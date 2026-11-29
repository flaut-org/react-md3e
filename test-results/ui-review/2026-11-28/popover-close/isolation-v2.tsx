import React from 'react';
import {createRoot} from 'react-dom/client';
import {Button,Popover,PopoverClose,ThemeProvider} from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motions from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const q=new URLSearchParams(location.search);
const mode=q.get('mode')||'motion';
const log=(stage,extra={})=>{window.qaEvents??=[];window.qaEvents.push({stage,...extra,time:performance.now()});};
const text=q.get('long')==='1'?'Зберегти зміни й закрити налаштування':'Done';
const theme={...themes[q.get('brand')||'material'],motion:motions[q.get('motion')||'expressive']};
function App(){return <ThemeProvider theme={theme} colorScheme={q.get('scheme')||'light'} dir={q.get('dir')||'ltr'} data-harness-version="popover-close-isolation-v2">
  <style>{`html{font-size:${q.get('font')||'100'}%;}body{margin:24px;font-family:Roboto,sans-serif;}input{display:block;font:inherit;max-width:100%;box-sizing:border-box;}`}</style>
  <h1>Close action controls</h1><input aria-label="Before" id="before"/>
  <Popover id="popup" aria-label="Isolated close action" trigger={<Button id="opener">Open options</Button>}
    onClose={(e,reason)=>{log('onClose',{reason,prevented:e.defaultPrevented});if(['hidden','layout','press'].includes(mode)){return false;}}}
    onOpenChange={(next,e)=>log('onOpenChange',{next,prevented:e.defaultPrevented})}>
    <label>Panel note<input id="note" defaultValue="Initial note"/></label>
    <p>Finish editing this panel.</p>
    {mode==='hidden'&&<>
      <PopoverClose id="hidden-close" hidden onClick={()=>log('hiddenClose')}>Hidden close</PopoverClose>
      <Button id="hidden-button" hidden onClick={()=>log('hiddenButton')}>Hidden Button</Button>
      <button id="hidden-bare" hidden type="button" onClick={()=>log('hiddenBare')}>Hidden native</button>
    </>}
    <PopoverClose id="close" fullWidth={mode==='layout'} onClick={(e)=>{log('consumerClick',{prevented:e.defaultPrevented});if(mode==='cancel-click'){e.preventDefault();log('afterPreventDefault',{prevented:e.defaultPrevented});}}}>{text}</PopoverClose>
    {mode==='layout'&&<><p>Equivalent Button:</p><Button id="paired-button" fullWidth>{text}</Button></>}
    <input aria-label="After panel action" id="inside-after"/>
  </Popover><input aria-label="After" id="after"/>
</ThemeProvider>;}
createRoot(document.getElementById('root')).render(<App/>);
