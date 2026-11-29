import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Skeleton, ThemeProvider } from '@flaut-travel/react-md3e';
import { Skeleton as SubpathSkeleton } from '@flaut-travel/react-md3e/skeleton';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

declare global {
  interface Window {
    qa: { events: string[]; refTag: string | null; setLoaded: (value: boolean) => void };
  }
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const [animation, setAnimation] = useState<'pulse' | 'wave' | false>('pulse');
  const skeletonRef = useRef<HTMLSpanElement>(null);
  const events = useRef<string[]>([]);
  const params = new URLSearchParams(location.search);
  const rtl = params.get('dir') === 'rtl';
  const dark = params.get('theme') === 'dark';
  const large = params.get('large') === 'true';

  useEffect(() => {
    window.qa = { events: events.current, refTag: skeletonRef.current?.tagName ?? null, setLoaded };
  }, []);

  const note = (event: string) => events.current.push(event);

  return (
    <ThemeProvider colorScheme={dark ? 'dark' : 'light'}>
      <main dir={rtl ? 'rtl' : 'ltr'} data-harness-version="skeleton-v1" style={{ fontFamily: 'Roboto, sans-serif', fontSize: large ? 32 : 16, maxWidth: 920, padding: 20, margin: '0 auto', boxSizing: 'border-box', minHeight: '100vh', background: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)' }}>
        <h1 style={{ fontSize: '1.4em', marginTop: 0 }}>Skeleton independent consumer</h1>
        <p style={{ fontSize: 14 }}>Built public package. Labels sit outside decorative placeholders.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          <button id="before" onClick={() => note('before')}>Before</button>
          <button id="toggle" onClick={() => { note('toggle'); setLoaded((value) => !value); }}>Toggle loaded content</button>
          <button id="change-animation" onClick={() => setAnimation((value) => value === 'pulse' ? 'wave' : value === 'wave' ? false : 'pulse')}>Cycle animation</button>
          <button id="after" onClick={() => note('after')}>After</button>
        </div>
        <section id="variants" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 20 }} aria-label="Variant gallery">
          {(['text', 'rectangular', 'rounded', 'circular'] as const).map((variant) => <div key={variant}><div style={{ fontSize: 14 }}>{variant}</div><Skeleton id={`variant-${variant}`} variant={variant} width={160} height={40} animation={false} /></div>)}
          <div><div style={{ fontSize: 14 }}>square circle</div><Skeleton id="square-circle" variant="circular" width={48} height={48} animation={false} /></div>
          <div><div style={{ fontSize: 14 }}>subpath</div><SubpathSkeleton id="subpath" variant="rounded" width={100} height={40} animation={false} ref={skeletonRef} data-ref-check="forwarded" /></div>
        </section>
        <section id="motion-zone" aria-label="Animation gallery" style={{ width: '100%', maxWidth: 700, marginBottom: 20 }}>
          <div style={{ fontSize: 14 }}>Pulse / wave / static, fixed flow geometry</div>
          <div id="pulse-parent" style={{ height: 40 }}><Skeleton id="pulse" variant="rounded" width="100%" height={40} /></div>
          <div id="pulse-marker" style={{ height: 8 }} />
          <div id="wave-parent" style={{ height: 40 }}><Skeleton id="wave" variant="rounded" width="100%" height={40} animation="wave" /></div>
          <div id="wave-marker" style={{ height: 8 }} />
          <Skeleton id="static" variant="rounded" width="100%" height={24} animation={false} />
        </section>
        <section id="children-zone" aria-label="Intrinsic child probes" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 14 }}>Plain-text child / wrapped text / interactive child</div>
          <Skeleton id="plain-text" animation={false}>PRIVATE PLACEHOLDER TEXT</Skeleton>
          <Skeleton id="wrapped-text" animation={false}><span>PRIVATE WRAPPED TEXT</span></Skeleton>
          <Skeleton id="interactive" animation={false}><button id="child-button" onClick={() => note('hidden-child')}>Hidden child button</button><a id="child-link" href="#after" onClick={() => note('hidden-link')}>Hidden child link</a><input aria-label="Hidden input" defaultValue="Hidden input" /></Skeleton>
          <div style={{ width: 180 }}><Skeleton id="long-plain-text" animation={false}>Multiline intrinsic loading content that should never become visible while sizing this placeholder.</Skeleton></div>
        </section>
        <section id="native-zone" aria-label="Native hidden probes" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 14 }}>hidden=true Skeleton (should occupy no space) / bare span control</div>
          <Skeleton id="native-hidden" hidden variant="rounded" width={160} height={40} animation={false} />
          <span id="bare-hidden" hidden>BARE HIDDEN CONTROL</span>
          <div id="native-marker" style={{ fontSize: 14 }}>Visible marker after hidden placeholders</div>
          <Skeleton id="native-visible" hidden={false} variant="rectangular" width={160} height={8} animation={false} />
        </section>
        <section id="size-zone" aria-label="Boundary sizing probes" style={{ marginBottom: 20 }}>
          <div id="constrained" style={{ width: '100%', maxWidth: 180, border: '1px dashed currentColor' }}>
            <Skeleton id="percent-size" variant="rectangular" width="100%" height={20} animation={false} />
            <Skeleton id="calc-size" variant="rectangular" width="calc(100% - 20px)" height="2rem" animation={false} />
            <Skeleton id="zero-size" variant="rectangular" width={0} height={0} animation={false} />
          </div>
        </section>
        <section id="replacement-zone" aria-label="Loading region" aria-busy={!loaded} style={{ marginBottom: 20 }}>
          <span role="status" style={{ fontSize: 14 }}>{loaded ? 'Content ready' : 'Loading content'}</span>
          <div id="replacement-parent" style={{ height: 40, width: '100%', maxWidth: 180 }}>
            {loaded ? <div id="loaded" style={{ width: '100%', height: 40, boxSizing: 'border-box', overflow: 'hidden' }}>Loaded region</div> : <Skeleton id="replacement" variant="rectangular" width="100%" height={40} animation={animation} />}
          </div>
          <div id="replacement-marker" style={{ height: 12, fontSize: 12 }}>Marker after region</div>
        </section>
        <ThemeProvider colorScheme={dark ? 'light' : 'dark'}>
          <section id="nested-theme" aria-label="Nested opposite theme" style={{ padding: 12, background: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)' }}>
            <div style={{ fontSize: 14 }}>Nested opposite theme</div>
            <Skeleton id="nested-skeleton" variant="rounded" width="100%" height={32} animation={false} />
          </section>
        </ThemeProvider>
      </main>
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
