// biome-ignore-all lint/style/useNamingConvention: import map keys are icon export names (PascalCase)
import {
  act,
  createElement,
  createRef,
  forwardRef,
  type ReactNode,
} from 'react';
import ReactDOM from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createDynamicIcon,
  type DynamicIconProps,
  type IconImports,
  variantSuffix,
} from '../src/dynamic/DynamicIcon';

// This file drives React through act(); opt the environment in so act() does
// not warn that it is "not configured to support act(...)".
Reflect.set(globalThis, 'IS_REACT_ACT_ENVIRONMENT', true);

// biome-ignore lint/suspicious/noEmptyBlockStatements: intentional noop for mock
function noop() {}

interface TestProps
  extends DynamicIconProps<'colored' | 'mono' | 'Circle' | 'Square'> {
  name?: string | undefined;
}

const roots: ReactDOM.Root[] = [];

afterEach(() => {
  for (const root of roots) {
    act(() => root.unmount());
  }
  roots.length = 0;
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

/** Renders `element` (letting lazy imports settle) and returns the container. */
async function render(element: ReactNode): Promise<{
  container: HTMLDivElement;
  rerender: (next: ReactNode) => Promise<void>;
}> {
  const container = document.createElement('div');
  const root = ReactDOM.createRoot(container);
  roots.push(root);
  await act(() => {
    root.render(element);
  });
  return {
    container,
    rerender: async next => {
      await act(() => {
        root.render(next);
      });
    },
  };
}

// A stub icon, shaped like the createIcon components the modules export.
const StubIcon = forwardRef<SVGSVGElement, Record<string, unknown>>(
  (props, ref) => createElement('svg', { ...props, ref, 'data-stub': '' }),
);

/**
 * A dynamic icon resolving any `name` to the target `target` (`null`: no
 * icon), with the extra variant suffixes `variants`.
 */
function dynamicIcon(
  imports: IconImports,
  target: string | null = 'Stub',
  variants: readonly string[] = [],
) {
  return createDynamicIcon<TestProps>({
    displayName: 'TestIcon',
    resolve: () => target ?? undefined,
    imports,
    variants,
    identifiers: ['name'],
  });
}

const fallback = createElement('span', null, 'fallback');

describe('createDynamicIcon', () => {
  it('renders the icon once its module has loaded', async () => {
    const Icon = dynamicIcon({
      Stub: () => Promise.resolve({ Stub: StubIcon }),
    });
    const { container } = await render(
      createElement(Icon, { name: 'x', fallback }),
    );
    expect(container.querySelector('svg[data-stub]')).not.toBeNull();
    expect(container.textContent).toBe('');
  });

  it('forwards icon props but not its own props', async () => {
    const Icon = dynamicIcon({
      StubMono: () => Promise.resolve({ StubMono: StubIcon }),
    });
    const { container } = await render(
      createElement(Icon, {
        name: 'x',
        variant: 'mono',
        fallback,
        width: 32,
        className: 'icon',
      }),
    );
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('width')).toBe('32');
    expect(svg?.getAttribute('class')).toBe('icon');
    expect(svg?.hasAttribute('name')).toBe(false);
    expect(svg?.hasAttribute('variant')).toBe(false);
  });

  it('forwards a ref to the loaded <svg>', async () => {
    const Icon = dynamicIcon({
      Stub: () => Promise.resolve({ Stub: StubIcon }),
    });
    const ref = createRef<SVGSVGElement>();
    await render(createElement(Icon, { name: 'x', ref }));
    expect(ref.current).toBeInstanceOf(SVGSVGElement);
  });

  it('has the given displayName', () => {
    expect(dynamicIcon({}).displayName).toBe('TestIcon');
  });

  describe('fallback', () => {
    it('renders for an unknown identifier, and nothing without one', async () => {
      vi.spyOn(console, 'warn').mockImplementation(noop);
      const Icon = dynamicIcon({}, null);
      const titled = await render(createElement(Icon, { name: 'a', fallback }));
      expect(titled.container.textContent).toBe('fallback');
      const bare = await render(createElement(Icon, { name: 'a' }));
      expect(bare.container.innerHTML).toBe('');
    });

    it('renders when the import map lacks the export name', async () => {
      vi.spyOn(console, 'warn').mockImplementation(noop);
      const Icon = dynamicIcon({}, 'Unmapped');
      const { container } = await render(createElement(Icon, { fallback }));
      expect(container.textContent).toBe('fallback');
    });

    it('renders for an unknown variant', async () => {
      vi.spyOn(console, 'warn').mockImplementation(noop);
      const Icon = dynamicIcon(
        { StubCircle: () => Promise.resolve({ StubCircle: StubIcon }) },
        'Stub',
        ['Circle'],
      );
      const { container } = await render(
        // @ts-expect-error a variant the category does not ship
        createElement(Icon, { variant: 'circle', fallback }),
      );
      expect(container.textContent).toBe('fallback');
    });

    it('renders when the icon lacks the variant', async () => {
      vi.spyOn(console, 'warn').mockImplementation(noop);
      const Icon = dynamicIcon(
        { Stub: () => Promise.resolve({ Stub: StubIcon }) },
        'Stub',
        ['Circle'],
      );
      const { container } = await render(
        createElement(Icon, { variant: 'Circle', fallback }),
      );
      expect(container.textContent).toBe('fallback');
    });

    it('renders when the module lacks the export', async () => {
      vi.spyOn(console, 'warn').mockImplementation(noop);
      const Icon = dynamicIcon({ Stub: () => Promise.resolve({}) });
      const { container } = await render(createElement(Icon, { fallback }));
      expect(container.textContent).toBe('fallback');
      expect(container.querySelector('svg')).toBeNull();
    });

    it('renders when the import fails, and a later render retries', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
      const error = new Error('chunk failed');
      const load = vi
        .fn<() => Promise<Readonly<Record<string, unknown>>>>()
        .mockRejectedValueOnce(error)
        .mockResolvedValue({ Stub: StubIcon });
      const Icon = dynamicIcon({ Stub: load });

      const { container, rerender } = await render(
        createElement(Icon, { name: 'a', fallback }),
      );
      expect(container.textContent).toBe('fallback');
      expect(container.querySelector('svg')).toBeNull();
      expect(warn).toHaveBeenCalledWith(
        '[react-web3-icons] TestIcon: loading icon "Stub" failed; rendering the fallback until a later render retries.',
        error,
      );

      await rerender(createElement(Icon, { name: 'b', fallback }));
      expect(load).toHaveBeenCalledTimes(2);
      expect(container.querySelector('svg[data-stub]')).not.toBeNull();
    });

    it('retries a chunk that loaded without the export', async () => {
      vi.spyOn(console, 'warn').mockImplementation(noop);
      const load = vi
        .fn<() => Promise<Readonly<Record<string, unknown>>>>()
        .mockResolvedValueOnce({})
        .mockResolvedValue({ Stub: StubIcon });
      const Icon = dynamicIcon({ Stub: load });

      const { container, rerender } = await render(
        createElement(Icon, { name: 'a', fallback }),
      );
      expect(container.textContent).toBe('fallback');

      await rerender(createElement(Icon, { name: 'b', fallback }));
      expect(load).toHaveBeenCalledTimes(2);
      expect(container.querySelector('svg[data-stub]')).not.toBeNull();
    });
  });

  describe('development warnings', () => {
    it('warn once per unknown input', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
      const Icon = dynamicIcon({}, null);
      await render(createElement(Icon, { name: 'nope' }));
      await render(createElement(Icon, { name: 'nope' }));
      await render(createElement(Icon, { name: undefined }));
      expect(warn.mock.calls).toEqual([
        [
          '[react-web3-icons] TestIcon: no icon for name="nope"; rendering the fallback.',
        ],
        [
          '[react-web3-icons] TestIcon: no icon for name=undefined; rendering the fallback.',
        ],
      ]);
    });

    it('warn once per chunk without its export', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
      const Icon = dynamicIcon(
        { Missing: () => Promise.resolve({}) },
        'Missing',
      );
      await render(createElement(Icon));
      await render(createElement(Icon));
      expect(warn.mock.calls).toEqual([
        [
          '[react-web3-icons] TestIcon: the chunk of icon "Missing" does not export it; rendering the fallback until a later render retries.',
        ],
      ]);
    });

    it('warn once per unknown or missing variant', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
      const Icon = dynamicIcon({}, 'Other', ['Circle', 'Square']);
      await render(createElement(Icon, { variant: 'Circle' }));
      await render(createElement(Icon, { variant: 'Circle' }));
      await render(createElement(Icon));
      // @ts-expect-error a variant the category does not ship
      await render(createElement(Icon, { variant: 'Round' }));
      // @ts-expect-error a variant the category does not ship
      await render(createElement(Icon, { variant: 'Round' }));
      expect(warn.mock.calls).toEqual([
        [
          '[react-web3-icons] TestIcon: Other has no "Circle" variant; rendering the fallback.',
        ],
        [
          '[react-web3-icons] TestIcon: Other has no "colored" variant; rendering the fallback.',
        ],
        [
          '[react-web3-icons] TestIcon: unknown variant "Round" (expected one of "colored", "mono", "Circle", "Square"); rendering the fallback.',
        ],
      ]);
    });

    it('are silent in production', async () => {
      vi.stubEnv('NODE_ENV', 'production');
      const warn = vi.spyOn(console, 'warn');
      await render(createElement(dynamicIcon({}, null), { name: 'prod' }));
      await render(
        // @ts-expect-error a variant the category does not ship
        createElement(dynamicIcon({}), { variant: 'ProdVariant' }),
      );
      await render(createElement(dynamicIcon({}, 'ProdUnmapped')));
      await render(
        createElement(
          dynamicIcon(
            { ProdMissing: () => Promise.resolve({}) },
            'ProdMissing',
          ),
        ),
      );
      await render(
        createElement(
          dynamicIcon(
            { ProdFailing: () => Promise.reject(new Error('offline')) },
            'ProdFailing',
          ),
        ),
      );
      expect(warn).not.toHaveBeenCalled();
    });

    it('are silent where no bundler defined process.env.NODE_ENV', () => {
      const warn = vi.spyOn(console, 'warn');
      const element = createElement(dynamicIcon({}, null), {
        name: 'no-process',
        fallback,
      });
      // Render synchronously so `process` is missing only while this code
      // runs: removing it across an await would also break Vitest's own
      // process.nextTick-based RPC.
      vi.stubGlobal('process', undefined);
      let markup: string;
      try {
        markup = renderToStaticMarkup(element);
      } finally {
        vi.unstubAllGlobals();
      }
      expect(markup).toBe('<span>fallback</span>');
      expect(warn).not.toHaveBeenCalled();
    });
  });
});

/**
 * A dynamic icon whose every input resolves to a deferred target with the
 * key `key`, loaded by `load` (like `<CoinIcon address>`).
 */
function deferredIcon(
  imports: IconImports,
  load: () => Promise<string | undefined>,
  key = 'k',
) {
  return createDynamicIcon<TestProps>({
    displayName: 'TestIcon',
    resolve: () => ({ key, load }),
    imports,
    variants: ['Circle'],
    identifiers: ['name'],
  });
}

describe('deferred targets', () => {
  it('render the icon the loaded table names, in the requested variant', async () => {
    const load = vi.fn(() => Promise.resolve<string | undefined>('Stub'));
    const Icon = deferredIcon(
      { StubMono: () => Promise.resolve({ StubMono: StubIcon }) },
      load,
      'mono-key',
    );
    const { container, rerender } = await render(
      createElement(Icon, { name: 'a', variant: 'mono', fallback }),
    );
    expect(container.querySelector('svg[data-stub]')).not.toBeNull();
    await rerender(createElement(Icon, { name: 'b', variant: 'mono' }));
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('render the fallback for good when the table has no icon', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
    const load = vi.fn(() => Promise.resolve<string | undefined>(undefined));
    const Icon = deferredIcon({}, load, 'none-key');
    const { container, rerender } = await render(
      createElement(Icon, { name: 'deferred-none', fallback }),
    );
    expect(container.textContent).toBe('fallback');
    await rerender(createElement(Icon, { name: 'deferred-none', fallback }));
    expect(container.textContent).toBe('fallback');
    expect(load).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls).toEqual([
      [
        '[react-web3-icons] TestIcon: no icon for name="deferred-none"; rendering the fallback.',
      ],
    ]);
  });

  it('render the fallback when the named icon lacks the variant', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
    const Icon = deferredIcon(
      { Deferred: () => Promise.resolve({ Deferred: StubIcon }) },
      () => Promise.resolve('Deferred'),
      'variant-key',
    );
    const { container } = await render(
      createElement(Icon, { name: 'a', variant: 'Circle', fallback }),
    );
    expect(container.textContent).toBe('fallback');
    expect(warn.mock.calls).toEqual([
      [
        '[react-web3-icons] TestIcon: Deferred has no "Circle" variant; rendering the fallback.',
      ],
    ]);
  });

  it('retry a table that failed to load', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
    const error = new Error('table failed');
    const load = vi
      .fn<() => Promise<string | undefined>>()
      .mockRejectedValueOnce(error)
      .mockResolvedValue('Stub');
    const Icon = deferredIcon(
      { Stub: () => Promise.resolve({ Stub: StubIcon }) },
      load,
      'retry-key',
    );
    const { container, rerender } = await render(
      createElement(Icon, { name: 'a', fallback }),
    );
    expect(container.textContent).toBe('fallback');
    expect(warn).toHaveBeenCalledWith(
      '[react-web3-icons] TestIcon: loading icon "retry-key " failed; rendering the fallback until a later render retries.',
      error,
    );
    await rerender(createElement(Icon, { name: 'b', fallback }));
    expect(load).toHaveBeenCalledTimes(2);
    expect(container.querySelector('svg[data-stub]')).not.toBeNull();
  });
});

describe('variantSuffix', () => {
  const variants = ['Circle', 'CircleMono'];

  it.each([
    [undefined, ''],
    [null, ''],
    ['colored', ''],
    ['mono', 'Mono'],
    ['Circle', 'Circle'],
    ['CircleMono', 'CircleMono'],
  ])('%j selects %j', (variant, suffix) => {
    expect(variantSuffix(variant, variants)).toBe(suffix);
  });

  it.each(['Square', 'circle', 'Mono', '', 1])('rejects %j', variant => {
    expect(variantSuffix(variant, variants)).toBeUndefined();
  });
});
