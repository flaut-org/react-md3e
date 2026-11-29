import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Surface } from '@flaut-travel/react-md3e/surface';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { Button } from '@flaut-travel/react-md3e/button';
import { Popover } from '@flaut-travel/react-md3e/popover';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from './themes.json';
import './harness.css';

const shapes = ['none', 'extraSmall', 'small', 'medium', 'large', 'largeIncreased', 'extraLarge', 'extraLargeIncreased', 'extraExtraLarge', 'full'] as const;
const roles = ['surface', 'surfaceDim', 'surfaceBright', 'surfaceContainerLowest', 'surfaceContainerLow', 'surfaceContainer', 'surfaceContainerHigh', 'surfaceContainerHighest', 'inverseSurface', 'primary', 'primaryContainer', 'secondary', 'secondaryContainer', 'tertiary', 'tertiaryContainer', 'error', 'errorContainer'] as const;
const tags = ['div', 'span', 'article', 'section', 'aside', 'figure', 'header', 'footer', 'main'] as const;
const log = (kind: string, detail = '') => {
  (window as any).surfaceEvents.push({ kind, detail, time: performance.now() });
};
(window as any).surfaceEvents = [];
(window as any).surfaceRefs = {};

function App() {
  const [step, setStep] = useState(0);
  const [large, setLarge] = useState(false);
  const [more, setMore] = useState(false);
  const [scheme, setScheme] = useState<'light' | 'dark'>('light');
  const [themeName, setThemeName] = useState<'default' | 'forest' | 'expressive'>('default');
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr');

  return <ThemeProvider colorScheme={scheme} theme={themeName === 'default' ? undefined : themes[themeName] as any} data-harness-version="surface-v1" dir={direction}>
    <div className="page">
      <h1>Surface independent QA</h1>
      <nav aria-label="Diagnostic controls" className="controls">
        <button id="scheme-toggle" onClick={() => setScheme(scheme === 'light' ? 'dark' : 'light')}>Toggle scheme ({scheme})</button>
        <button id="theme-toggle" onClick={() => setThemeName(themeName === 'default' ? 'forest' : themeName === 'forest' ? 'expressive' : 'default')}>Theme ({themeName})</button>
        <button id="direction-toggle" onClick={() => setDirection(direction === 'ltr' ? 'rtl' : 'ltr')}>Direction ({direction})</button>
        <button id="large-toggle" onClick={() => setLarge(!large)}>200% text</button>
      </nav>
      <section id="gallery" aria-labelledby="gallery-title">
        <h2 id="gallery-title">Corner roles</h2>
        <div className="grid corners">{shapes.map(shape => <Surface key={shape} id={`shape-${shape}`} data-qa-shape={shape} shape={shape} color="secondaryContainer" className="corner-sample">{shape}</Surface>)}</div>
        <h2>Color roles</h2>
        <div className="grid colors">{roles.map(color => <Surface key={color} id={`role-${color}`} data-qa-role={color} color={color} className="color-sample"><span>{color}</span></Surface>)}</div>
        <h2>Elevation and outline</h2>
        <div className="grid elevations">{([0,1,2,3,4,5] as const).map(elevation => <Surface key={elevation} id={`elevation-${elevation}`} data-qa-elevation={elevation} elevation={elevation} color="primaryContainer" className="elevation-sample">Level {elevation}</Surface>)}</div>
        <Surface variant="outlined" color="secondaryContainer" elevation={3} id="outlined" className="outline-sample">Outlined + elevation 3</Surface>
      </section>
      <section id="boundaries">
        <h2>Boundary consumers</h2>
        <div className="boundaries-grid">
          <div className="growth-parent" id="growth-parent">
            <Surface id="growth" component="article" color="tertiaryContainer" style={{ fontSize: large ? 32 : 16, lineHeight: 1.5 }}>
              <h3>Wrapping content</h3>
              <p id="growth-text">A long consumer message remains in normal flow. Kyiv to Auckland via an extraordinarilylongunbrokensentencewhichisdeliberatelywrappedbytheconsumer.</p>
              {more && <p id="more-text">Additional application content increases the container height without overwriting the next sibling.</p>}
              <button id="grow-button" onClick={() => setMore(!more)}>Toggle extra text</button>
            </Surface>
            <div id="growth-sibling">Following content</div>
          </div>
          <Surface id="rtl-surface" dir="rtl" color="primaryContainer" className="rtl-sample"><h3>تفاصيل الرحلة</h3><p>يمكن قراءة تفاصيل الرحلة وتعديلها داخل حاوية مرنة بعرض محدود.</p><button id="rtl-action" onClick={() => log('rtl-action')}>تأكيد الحجز</button></Surface>
          <div id="scroll-parent" className="scroll-parent"><Surface id="scroll-surface" color="surfaceContainerHigh"><p>A surface inside an explicitly constrained scrolling parent.</p><p className="tall-copy">Scroll to the action below.</p><button id="scroll-action" onClick={() => log('scroll-action')}>Reached scroll action</button></Surface></div>
        </div>
        <div id="clip-pair" className="clip-pair">{([false,true] as const).map(clip => <div className="clip-column" key={String(clip)}><h3>clip={String(clip)}</h3><Surface id={`clip-${clip}`} shape="extraLarge" clip={clip} color="secondaryContainer" className="clip-sample"><button id={`clip-child-${clip}`} className="overflow-child" onClick={() => log(`clip-child-${clip}`)}>Outside child</button><span className="center-label">Container</span></Surface></div>)}</div>
        <div className="native-block" id="native-block">
          <h3>Native attribute controls</h3>
          <Surface id="hidden-surface" hidden color="errorContainer"><button id="hidden-action">Hidden surface child must not render</button></Surface>
          <div id="hidden-native" hidden><button>Native hidden control</button></div>
          <Surface id="inert-surface" inert color="surfaceContainer"><button id="inert-action">Inert child</button></Surface>
          <Surface id="styled" className="custom-class" title="native title" aria-label="Custom surface" data-custom="forwarded" style={{ padding: 7, borderRadius: 2 }}>Consumer style and attributes</Surface>
          <p id="inline-parent">Before <Surface id="inline-span" component="span" color="primaryContainer">inline span</Surface> after</p>
        </div>
      </section>
      <section id="interactive-a11y" aria-labelledby="interaction-title">
        <h2 id="interaction-title">Child input and nested overlay</h2>
        <button id="before-interactions">Before surface</button>
        <Surface id="passive" component="section" aria-label="Trip controls" color="surfaceContainerLow" className="interaction-surface" onClick={() => log('root-click')}>
          <button id="native-action" onClick={() => log('native-action')}>Native action</button>
          <a href="#interaction-title" id="native-link" onClick={() => log('native-link')}>Trip link</a>
          <label>Trip name <input id="native-input" defaultValue="Kyiv" /></label>
          <Button id="library-action" onClick={() => log('library-action')}>Library action</Button>
          <Popover aria-label="Trip details" trigger={<Button id="popover-trigger">Open details</Button>}>
            <Surface id="nested-popup-surface" color="tertiaryContainer" shape="largeIncreased" style={{ padding: 16 }}><p>Nested Surface in a portal</p><button id="popup-action" onClick={() => log('popup-action')}>Popup action</button></Surface>
          </Popover>
        </Surface>
        <button id="after-interactions">After surface</button>
      </section>
      <section aria-label="Presentation stability" id="stability-section">
        <h2>Rapid presentation update</h2>
        <button id="step-button" onClick={() => setStep(value => value + 1)}>Advance presentation</button><output id="step-count">{step}</output>
        <div id="fixed-parent" className="fixed-parent"><Surface id="dynamic" shape={step % 2 ? 'extraLargeIncreased' : 'medium'} color={step % 2 ? 'primaryContainer' : 'surface'} elevation={step % 2 ? 5 : 0} variant={step % 2 ? 'outlined' : 'filled'} className="dynamic"><span id="dynamic-marker">Marker</span></Surface></div>
      </section>
      <section aria-label="Native tags"><h2>Native tag matrix</h2><div id="tag-matrix">{tags.map(component => <Surface key={component} id={`tag-${component}`} component={component} ref={(node: HTMLElement | null) => { if (node) { (window as any).surfaceRefs[component] = node.tagName + ':' + node.id; } }} className="tag-sample">Native {component}</Surface>)}</div></section>
    </div>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
