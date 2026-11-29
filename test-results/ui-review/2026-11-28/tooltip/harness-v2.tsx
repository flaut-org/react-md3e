import React, { Fragment, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Tooltip, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const q = new URLSearchParams(location.search);
const variant = q.get('variant') === 'rich' ? 'rich' : 'plain';
const placement = q.get('placement') || (variant === 'rich' ? 'bottom-start' : 'top');
const longText = 'Carry-on baggage is included. Review your fare conditions before departure. '.repeat(30);
const localized = 'מידע על הכבודה — حقيبة اليد مشمولة. ';
const events: unknown[] = [];
window.__tooltipAudit = { version: 'tooltip-v2', events };
function log(type: string, data: unknown = {}) { events.push({ time: performance.now(), type, data }); }
document.addEventListener('focusin', (e) => log('focusin', (e.target as HTMLElement).id));
document.addEventListener('focusout', (e) => log('focusout', (e.target as HTMLElement).id));
function App() {
  const [open, setOpen] = useState(q.get('state') === 'open');
  const [large, setLarge] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [actions, setActions] = useState(0);
  const [outer, setOuter] = useState(true);
  const titleType = q.get('title');
  const empty: Record<string, unknown> = { null: null, false: false, true: true, empty: '', array: [false, <Fragment key="empty" />], zero: 0 };
  let title: React.ReactNode = removed ? null : titleType && titleType in empty ? empty[titleType] as React.ReactNode : q.has('long') || large ? longText : q.has('word') ? 'VeryLongUnbrokenInformation'.repeat(20) : q.has('rtl') ? localized.repeat(4) : <>Carry-on baggage: <strong>8 kg</strong>.</>;
  const brand = q.get('brand') || 'material';
  const selected = themes[brand] || themes.material;
  const motion = motions[q.get('motion') || 'expressive'];
  const theme = { ...selected, ...motion, cssVariables: { ...selected.cssVariables, ...motion.cssVariables } };
  const scaledVars = q.has('font2') ? Object.fromEntries(Object.entries(theme.cssVariables).filter(([k]) => k.includes('typescale') && (k.includes('size') || k.includes('line-height'))).map(([k, v]) => [k, String(v).replace(/([0-9.]+)(rem|em|px)$/, (_, n, unit) => (Number(n) * 2) + unit)])) : {};
  const edge = q.get('edge');
  const clipped = q.get('parent') === 'hidden';
  const scrolling = q.get('parent') === 'scroll';
  const nested = q.get('parent') === 'dialog' || q.get('parent') === 'popover';
  const position: React.CSSProperties = nested ? {} : edge ? { position: 'fixed', [edge.includes('left') ? 'left' : 'right']: 8, [edge.includes('top') ? 'top' : 'bottom']: 8 } : { position: 'fixed', top: '45vh', left: '50vw', transform: 'translateX(-50%)' };
  const stateProps = q.has('state') ? { open, onOpenChange: (value: boolean, e: Event) => { log('open-request', { value, event: e.type, defaultPrevented: e.defaultPrevented }); if (q.get('cancel') === 'all' || q.get('cancel') === (value ? 'open' : 'close')) { return false; } if (q.get('cancel') === 'prevent') { e.preventDefault(); return; } if (q.get('state') !== 'hold') { setOpen(value); } } } : { onOpenChange: (value: boolean, e: Event) => { log('open-request', { value, event: e.type }); } };
  const parts = <>
    <Tooltip {...stateProps} variant={variant} {...(variant === 'rich' ? { headline: q.has('rtl') ? 'معلومات الأمتعة' : 'Baggage information', persistent: q.has('persistent'), actions: q.has('noactions') ? undefined : <><Button id="action-one" variant="text" onClick={() => { setActions(n => n + 1); log('action-one'); if (q.has('dynamic')) { setTimeout(() => setLarge(v => !v), 80); } }}>{q.has('longactions') ? 'Review all baggage information and conditions' : 'Review'}</Button><Button id="action-two" variant="text" onClick={() => { setRemoved(true); log('action-two'); }}>{q.has('longactions') ? 'Dismiss this detailed information panel' : 'Clear'}</Button></> } : { disableInteractive: q.has('noninteractive'), disableTouchListener: q.has('notouch') })} title={title} placement={placement as any} disabled={q.has('disabled')} arrow={q.has('arrow')} enterDelay={q.has('fast') ? 30 : 500} data-testid="tip" id="audit-tip" dir={q.has('explicitdir') ? 'rtl' : undefined}>
      <Button id="trigger" aria-describedby={q.has('described') ? 'prior-description' : undefined} onClick={() => { setClicks(n => n + 1); log('trigger-click'); }}>Baggage</Button>
    </Tooltip>
    <Button id="after" variant="text">After tooltip</Button>
  </>;
  const anchor = <div id="anchor-host" style={{ ...position, ...(clipped ? { width: 145, height: 44, overflow: 'hidden' } : {}), ...(scrolling ? { width: 330, height: 130, overflow: 'auto', border: '1px solid gray' } : {}) }}>
    {scrolling ? <div style={{ width: 500, height: 500, paddingTop: 60, paddingLeft: 100 }}>{parts}</div> : parts}
  </div>;
  useEffect(() => { log('mounted'); }, []);
  return <ThemeProvider theme={theme} colorScheme={q.get('scheme') === 'dark' ? 'dark' : 'light'} dir={q.has('rtl') ? 'rtl' : 'ltr'} data-harness-version="tooltip-v2" style={{ minHeight: '100vh', fontFamily: 'Roboto, sans-serif', ...scaledVars }}>
    <main style={{ minHeight: '100vh', background: 'var(--md-sys-color-surface)', color: 'var(--md-sys-color-on-surface)' }}>
      <h1 style={{ margin: 0, fontSize: 20, padding: 8 }}>Tooltip audit</h1>
      <p id="prior-description" style={{ margin: 8 }}>Additional baggage guidance</p>
      <Button id="outside" style={{ position: 'fixed', right: 8, top: 40 }}>Outside</Button>
      {q.get('parent') === 'dialog' ? <Dialog open={outer} onClose={(e, reason) => { log('outer-close', reason); setOuter(false); }}><DialogTitle>Outer dialog</DialogTitle><DialogContent>{anchor}</DialogContent></Dialog> : q.get('parent') === 'popover' ? <Popover open={outer} onOpenChange={(v) => { log('outer-open', v); setOuter(v); }} aria-label="Outer popover" trigger={<Button id="outer-trigger" style={{ position: 'fixed', left: 80, top: 100 }}>Outer</Button>} initialFocus={false}>{anchor}</Popover> : anchor}
      <output id="counts" style={{ position: 'fixed', bottom: 0, left: 0 }}>Clicks {clicks}; Actions {actions}</output>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
