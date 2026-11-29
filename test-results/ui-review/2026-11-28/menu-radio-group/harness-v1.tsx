import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Button, Dialog, DialogTitle, DialogContent, Menu, MenuRadioGroup, MenuRadioItem, ThemeProvider,
} from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';

const q = new URLSearchParams(location.search);
const scenario = q.get('case') ?? 'default';
const dir = q.get('dir') === 'rtl' ? 'rtl' : 'ltr';
const long = scenario === 'long';
const events: unknown[] = [];
(window as any).__qaEvents = events;
const log = (event: Event, value: string, group: string) => {
  const result: any = { group, value, type: event.type, constructor: event.constructor.name, preventedBefore: event.defaultPrevented, time: performance.now() };
  events.push(result);
  return result;
};
const brand = q.get('brand') === 'forest' ? themes.forest : themes.material;
const motion = q.get('motion') === 'standard' ? motions.standard : motions.expressive;
const theme: any = { ...brand, ...motion, cssVariables: { ...brand.cssVariables, ...motion.cssVariables } };
if (q.has('large')) {
  for (const key of Object.keys(theme.cssVariables)) {
    if (/typescale.*(size|line-height)$/.test(key)) {
      theme.cssVariables[key] = `calc(${theme.cssVariables[key]} * 2)`;
    }
  }
}

function App() {
  const [value, setValue] = useState('a');
  const [dialog, setDialog] = useState(false);
  const [disabled, setDisabled] = useState(scenario === 'disabled');
  const stay = q.get('stay') === '1';
  const hidden = scenario === 'hidden';
  const label = long
    ? <span data-testid="caption-a">خيارات الترتيب الخاصة بالمستندات والملفات المحفوظة لفترات طويلة في هذا الجهاز</span>
    : scenario === 'compound'
      ? <span data-testid="caption-a">Datenschutzgrundverordnungseinstellungen</span>
      : <span data-testid="caption-a">Sort order</span>;
  const primary = () => (
    <Menu
      trigger={<Button data-testid="trigger">Choose settings</Button>}
      data-testid="qa-menu"
      dir={dir}
      layout={q.get('layout') === 'standard' ? 'standard' : 'grouped'}
      variant={q.get('variant') === 'vibrant' ? 'vibrant' : 'standard'}
      density={q.get('dense') === '1' ? -3 : 0}
      modal={q.get('modal') === '1'}
      onOpenChange={(next, event) => { events.push({ type: 'open', next, event: event.type, time: performance.now() }); }}
    >
      <MenuRadioGroup
        data-testid="group-a" id="native-group" className="native-class" title="Native title"
        style={{ '--qa-native-prop': 'accepted' } as any}
        ref={(node) => { (window as any).__qaRef = node; }}
        label={scenario === 'aria' ? undefined : label}
        aria-label={scenario === 'aria' ? 'Sort order supplied by ARIA' : undefined}
        aria-labelledby={scenario === 'labelledby' ? 'external-label' : undefined}
        defaultValue={scenario === 'empty' ? 'missing' : 'a'}
        value={['frozen', 'controlled'].includes(scenario) ? value : undefined}
        disabled={disabled}
        onChange={(event, next) => {
          const result = log(event, next, 'a');
          if (scenario === 'cancel-event') { event.preventDefault(); result.preventedAfter = event.defaultPrevented; }
          if (scenario === 'controlled') { setValue(next); }
          if (scenario === 'cancel-false') { result.returned = false; return false; }
        }}
      >
        <MenuRadioItem value="a" data-testid="a" closeOnClick={!stay} leading="A">
          {long ? 'ترتيب المستندات حسب تاريخ التعديل الأحدث قبل تاريخ الإنشاء' : 'Alpha'}
        </MenuRadioItem>
        <MenuRadioItem value="b" data-testid="b" closeOnClick={!stay} leading="B"
          supportingText={long ? 'وصف إضافي يوضح سبب اختيار هذا الترتيب' : undefined}
          onClick={scenario === 'item-veto' ? () => false : undefined}>
          {long ? 'ترتيب الملفات المحفوظة حسب الأسماء المترجمة إلى اللغة العربية' : 'Beta'}
        </MenuRadioItem>
        {scenario === 'disabled-item' && <MenuRadioItem value="locked" disabled data-testid="locked" closeOnClick={false}>Locked option</MenuRadioItem>}
      </MenuRadioGroup>
      <MenuRadioGroup label="Independent setting" data-testid="group-b" defaultValue="c" onChange={(event, next) => log(event, next, 'b') && undefined}>
        <MenuRadioItem value="c" data-testid="c" closeOnClick={!stay}>Gamma</MenuRadioItem>
        <MenuRadioItem value="d" data-testid="d" closeOnClick={!stay}>Delta</MenuRadioItem>
      </MenuRadioGroup>
      {hidden && <MenuRadioGroup hidden label="Hidden setting" data-testid="hidden-group" defaultValue="secret">
        <MenuRadioItem value="secret" closeOnClick={false} data-testid="secret">Private hidden choice</MenuRadioItem>
      </MenuRadioGroup>}
    </Menu>
  );
  return (
    <ThemeProvider theme={theme} colorScheme={q.get('theme') === 'dark' ? 'dark' : 'light'}
      dir={dir} data-harness-version="menu-radio-group-v1" style={{ minHeight: '100vh', boxSizing: 'border-box', padding: 16 }}>
      <main style={{ maxWidth: '100%', fontFamily: 'Roboto, sans-serif' }}>
        <h1 style={{ fontSize: 20 }}>MenuRadioGroup independent QA</h1>
        <label>Before<input id="before" /></label>
        <span id="external-label" hidden>External sort label</span>
        <div data-testid="sentinel" style={{ height: 8 }} />
        <div data-testid="parent" style={scenario === 'constrained' ? { width: 160, height: 60, overflow: 'hidden', border: '1px solid gray' } : {}}>
          {scenario !== 'nested' && primary()}
        </div>
        {scenario === 'nested' && <>
          <Button onClick={() => setDialog(true)} data-testid="open-dialog">Open dialog</Button>
          <Dialog open={dialog} onClose={() => setDialog(false)}>
            <DialogTitle>Settings dialog</DialogTitle><DialogContent>{primary()}</DialogContent>
          </Dialog>
        </>}
        <label>After<input id="after" /></label>
        <p><button onClick={() => setValue('b')} id="set-value">Set controlled Beta</button>
          <button onClick={() => setDisabled(!disabled)} id="toggle-disabled">Toggle disabled</button></p>
        <div hidden data-testid="bare-hidden">Native hidden div control</div>
        <button id="native-button">Native button control</button>
        <output data-testid="controlled-value">{value}</output>
      </main>
    </ThemeProvider>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
