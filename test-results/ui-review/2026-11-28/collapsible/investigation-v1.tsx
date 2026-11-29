import React, { forwardRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Collapsible, ThemeProvider } from '@flaut-travel/react-md3e';
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import '@fontsource/roboto/400.css';

window.__control={version:'collapsible-investigation-v1',events:[],refs:{}};
const ref=(name)=>(node)=>{window.__control.refs[name]=node?.tagName;};
const event=(key)=>(next,e)=>window.__control.events.push({key,next,type:e.type,pointerType:e.pointerType||null,target:e.target?.id});
const Div=forwardRef((props,ref)=><div {...props} ref={ref}/>);
const Native=forwardRef((props,ref)=><button {...props} ref={ref}/>);
function BaseControl({id,render,nativeButton}){return <BaseCollapsible.Root id={id} onOpenChange={(n,d)=>event(id)(n,d.event)}><BaseCollapsible.Trigger render={render} nativeButton={nativeButton}/><BaseCollapsible.Panel>Base UI control details</BaseCollapsible.Panel></BaseCollapsible.Root>;}
createRoot(document.getElementById('root')).render(<ThemeProvider><style>{`body{font-family:Roboto,sans-serif;margin:24px;color:#242126;background:#fff8ff}section{margin:16px 0;padding:12px;border:1px solid #888;max-width:620px}button,[tabindex]{font:inherit;min-height:32px;border:1px solid currentColor;padding:6px;display:block;width:fit-content}p{margin:8px 0}h1{font-size:24px}.status{margin:8px 0;max-width:620px}`}</style><main data-harness-version="collapsible-investigation-v1"><h1>Collapsible trigger controls</h1>
  <section id="generated-case"><Collapsible id="generated" trigger={<button type="button" ref={ref('native')}>Generated id disclosure</button>} onOpenChange={event('native')}><p>Generated id details</p></Collapsible></section>
  <section id="custom-case"><Collapsible id="custom" trigger={<button type="button" id="consumer-id">Custom id disclosure</button>} onOpenChange={event('custom')}><p>Custom id details</p></Collapsible></section>
  <section id="custom-explicit-case"><Collapsible id="custom-explicit" trigger={<button type="button" id="explicit-id">Explicitly named disclosure</button>} panelProps={{'aria-labelledby':'explicit-id'}}><p>Explicitly named details</p></Collapsible></section>
  <section id="span-case"><Collapsible id="span" trigger={<span ref={ref('span')}>Intrinsic span trigger</span>} onOpenChange={event('span')}><p>Span details</p></Collapsible></section>
  <section id="div-case"><Collapsible id="div" trigger={<Div ref={ref('div')}>Forwarded div trigger</Div>} onOpenChange={event('div')}><p>Forwarded div details</p></Collapsible></section>
  <section id="function-native-case"><Collapsible id="function-native" trigger={<Native type="button" ref={ref('function-native')}>Forwarded button trigger</Native>} onOpenChange={event('function-native')}><p>Forwarded native details</p></Collapsible></section>
  <section id="base-span-case"><BaseControl id="base-span" nativeButton={false} render={<span>Base UI non-native span control</span>}/></section>
  <section id="base-div-case"><BaseControl id="base-div" nativeButton={false} render={<Div>Base UI non-native function control</Div>}/></section>
</main></ThemeProvider>);
