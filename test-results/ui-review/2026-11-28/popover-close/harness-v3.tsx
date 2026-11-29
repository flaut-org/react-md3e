import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Dialog, DialogContent, DialogTitle, Popover, PopoverClose, ThemeProvider } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const q = new URLSearchParams(location.search);
const mode = q.get('mode') || 'basic';
const theme = { ...(themes[q.get('brand') || 'material'] || themes.material), motion: motions[q.get('motion') || 'expressive'] || motions.expressive };
const log = (stage, details = {}) => {
  window.qaEvents ??= [];
  window.qaEvents.push({ stage, ...details, time: performance.now() });
};
const eventInfo = (e) => ({ type: e.type, native: e instanceof Event, constructor: e.constructor.name, prevented: e.defaultPrevented });
const icon = <svg viewBox="0 0 24 24"><path d="m5 5 14 14m0-14L5 19" stroke="currentColor" strokeWidth="2" /></svg>;

function App() {
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const final = useRef(null);
  const disabled = mode === 'disabled';
  const loading = mode === 'loading';
  const closeProps = {
    variant: q.get('variant') || 'filled',
    size: q.get('size') || 'small',
    shape: q.get('shape') || 'round',
    fullWidth: q.get('full') === '1',
    disabled,
    loading,
    startIcon: q.get('icons') === '1' ? icon : undefined,
    endIcon: q.get('icons') === '1' ? icon : undefined,
  };
  const label = q.get('long') === '1' ? 'Зберегти зміни й закрити налаштування' : 'Done';
  const onClose = (e, reason) => {
    log('onClose', { reason, ...eventInfo(e) });
    if (mode === 'prevent-close') { e.preventDefault(); }
    if (['cancel-close', 'native', 'layout'].includes(mode)) { return false; }
  };
  const onChange = (next, e) => {
    log('onOpenChange', { next, ...eventInfo(e) });
    if (!next && mode === 'prevent-change') { e.preventDefault(); }
    if (!next && mode === 'cancel-change') { return false; }
    if (!(mode === 'retain' && !next)) { setOpen(next); }
  };
  const content = (
    <>
      <label>Panel note<input id="note" defaultValue="Initial note" /></label>
      <p id="close-description">Close this panel after editing.</p>
      <PopoverClose
        {...closeProps}
        id="main-close"
        className="qa-close-forwarded"
        style={{ marginInlineStart: 7 }}
        selected={q.get('selected')==='1' ? true : undefined}
        title="Finish editing"
        aria-describedby="close-description"
        data-custom="forwarded"
        ref={(node) => { window.qaCloseRef = node; if (node) { node.dataset.refConnected = 'true'; } }}
        onClick={(e) => { log('consumerClick', { type: e.type, detail: e.detail, target: e.currentTarget.id }); if (mode === 'cancel-click') { e.preventDefault(); } }}
      >{label}</PopoverClose>
      {mode === 'layout' && <Button {...closeProps} id="paired-button">{label}</Button>}
      {mode === 'nested' && <Popover id="inner-popup" aria-label="Inner options" trigger={<Button id="inner-trigger">Open inner</Button>} onClose={(e,reason)=>log('innerClose',{reason})}><input id="inner-input" aria-label="Inner note"/><PopoverClose id="inner-close" onClick={()=>log('innerConsumer')}>Close inner</PopoverClose></Popover>}
      {mode === 'native' && <>
        <form id="inside-form" onSubmit={(e)=>{ e.preventDefault(); log('submit',{ submitter:e.nativeEvent.submitter?.id, data:[...new FormData(e.currentTarget,e.nativeEvent.submitter)] }); }} onReset={()=>log('reset')}>
          <label>Form value<input id="form-input" name="note" defaultValue="Default"/></label>
          <PopoverClose id="form-default" onClick={()=>log('formDefault')}>Default close</PopoverClose>
          <PopoverClose id="form-submit" type="submit" name="action" value="close" onClick={()=>log('formSubmitClick')}>Submit close</PopoverClose>
          <button id="bare-submit" type="submit" name="action" value="close" onClick={()=>log('bareSubmitClick')}>Native submit</button>
          <PopoverClose id="form-reset" type="reset" onClick={()=>log('formResetClick')}>Reset close</PopoverClose>
          <button id="bare-reset" type="reset" onClick={()=>log('bareResetClick')}>Native reset</button>
          <fieldset disabled><legend>Unavailable group</legend>
            <PopoverClose id="fieldset-close" onClick={()=>log('fieldsetClose')}>Disabled fieldset close</PopoverClose>
            <button id="fieldset-bare" type="button" onClick={()=>log('fieldsetBare')}>Disabled fieldset native</button>
          </fieldset>
          <fieldset disabled><legend>
            <PopoverClose id="legend-close" onClick={()=>log('legendClose')}>First legend close</PopoverClose>
            <button id="legend-bare" type="button" onClick={()=>log('legendBare')}>First legend native</button>
          </legend></fieldset>
          <PopoverClose id="hidden-close" hidden onClick={()=>log('hiddenClose')}>Hidden close</PopoverClose>
          <button id="hidden-bare" hidden type="button" onClick={()=>log('hiddenBare')}>Hidden native</button>
        </form>
        <PopoverClose id="external-submit" type="submit" form="external-form" name="action" value="external">External form close</PopoverClose>
      </>}
      <input id="panel-last" aria-label="Panel last focus sentinel" />
    </>
  );
  const popover = <Popover id="main-popup" aria-label="Close audit options" trigger={<Button id="opener">Open options</Button>}
    {...(['controlled','retain'].includes(mode) ? {open} : {})}
    onOpenChange={onChange} onClose={onClose} modal={q.get('modal')==='1'} keepMounted={q.get('keep')==='1'}
    finalFocus={q.get('final')==='1' ? final : undefined}
    style={{ display: undefined, ...(q.get('wide')==='1'?{inlineSize:500}: {}) }}>
    {content}
  </Popover>;
  return <ThemeProvider theme={theme} colorScheme={q.get('scheme') || 'light'} dir={q.get('dir') || 'ltr'} data-harness-version="popover-close-v3">
    <style>{`html {font-size:${q.get('font') || '100'}%;} body{margin:0;font-family:Roboto,sans-serif;} main{padding:24px;max-width:900px;} input{font:inherit;display:block;max-width:100%;box-sizing:border-box;} p{margin:12px 0;} #main-popup{${mode === 'layout' ? 'display:flex;flex-direction:column;gap:12px;' : ''}} #inside-form{display:flex;flex-direction:column;gap:12px;} fieldset{margin:0;} #parent{${q.get('constrain')==='1'?'height:110px;width:220px;overflow:hidden;border:2px solid;':''}} #external-form {margin-top:24px;}`}</style>
    <main><h1>PopoverClose audit</h1><input id="before" aria-label="Before focus sentinel"/>
      <div id="parent">{mode==='dialog'?<><Button id="dialog-trigger" onClick={()=>setDialogOpen(true)}>Open dialog</Button><Dialog open={dialogOpen} onClose={()=>setDialogOpen(false)}><DialogTitle>Dialog host</DialogTitle><DialogContent>{popover}<input aria-label="Dialog sentinel"/></DialogContent></Dialog></>:popover}</div>
      <input ref={final} id="after" aria-label="After focus sentinel"/>
      <form id="external-form" onSubmit={(e)=>{e.preventDefault();log('externalSubmit',{submitter:e.nativeEvent.submitter?.id,data:[...new FormData(e.currentTarget,e.nativeEvent.submitter)]});}}><input aria-label="External form value" name="external" defaultValue="Outside"/></form>
      <button id="native-focus-control" type="button">Native button focus control</button>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App />);
