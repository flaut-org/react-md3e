import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Typography, ThemeProvider, Dialog, DialogTitle, DialogContent, DialogActions, Popover, PopoverClose } from '@flaut-travel/react-md3e';
import { Typography as SubpathTypography } from '@flaut-travel/react-md3e/typography';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './custom-theme.css';
import './harness.css';
import customTheme from './custom-theme.json';

const roles = ['displayLarge', 'displayMedium', 'displaySmall', 'headlineLarge', 'headlineMedium', 'headlineSmall', 'titleLarge', 'titleMedium', 'titleSmall', 'bodyLarge', 'bodyMedium', 'bodySmall', 'labelLarge', 'labelMedium', 'labelSmall'] as const;
const aligns = ['start', 'end', 'left', 'right', 'center', 'justify', 'inherit'] as const;
const params = new URLSearchParams(location.search);
const view = params.get('view') || 'detail';
const scheme = params.get('scheme') === 'dark' ? 'dark' : 'light';
const direction = params.get('dir') === 'rtl' ? 'rtl' : 'ltr';
const wrapText = 'Plan your trip today. Київ та Львів чекають на вас. السفر اليوم ممتع. Visit new places and keep every line readable.';
const truncText = 'A long destination name with complete text remaining available in the DOM for assistive technology.';
const log = (name: string) => {
  ((window as any).auditEvents ??= []).push(name);
};
function CustomLink(props: React.ComponentPropsWithRef<'a'>) {
  return <a {...props} data-custom-forwarded="yes" />;
}
function Scale() {
  return <section id="scale" aria-label="All 30 roles">
    <Typography component="h1" variant="headlineLarge">Baseline and emphasized</Typography>
    <div className="scale-grid">{roles.map((variant) => <div className="scale-row" key={variant}>
      <code>{variant}</code>
      <Typography component="p" variant={variant} data-testid={`${variant}-baseline`}>Ag 0123 journey</Typography>
      <Typography component="p" variant={variant} emphasized data-testid={`${variant}-emphasized`}>Ag 0123 journey</Typography>
    </div>)}</div>
  </section>;
}
function Boundary() {
  return <section id="boundary" aria-label="Constrained text">
    <Typography component="h1" variant="titleLarge">Readable boundary text</Typography>
    <div id="flow-parent" className="flow-parent">
      <Typography component="p" id="flow-text">{wrapText}</Typography>
      <Typography component="p" id="flow-following" variant="labelLarge">Following content</Typography>
    </div>
    <Typography component="p" id="nowrap-block" className="truncated" noWrap>{truncText}</Typography>
    <Typography component="span" id="nowrap-inline" noWrap>Inline noWrap control</Typography>
    <Typography component="span" id="nowrap-inline-block" style={{display:"inline-block", width:180}} noWrap>{truncText}</Typography>
    <p className="inline-sentence">Before <Typography id="inline-text" variant="inherit">ordinary inline text</Typography> after.</p>
    <div className="alignment-grid">{aligns.map((align) => <div key={align}>
      <code>{direction}: {align}</code>
      <Typography component="p" className="alignment-box" data-align-case={align} align={align} dir={direction}>رحلة 123</Typography>
    </div>)}</div>
    <div className="scroller" id="scroll-parent"><Typography component="p" id="scroll-text">{wrapText} {wrapText}</Typography></div>
    <div className="transformed"><Typography component="p" id="transformed-text">{wrapText}</Typography></div>
    <div hidden><Typography component="p" id="hidden-text">Consumer hidden text</Typography></div>
    <details><summary>Native unbreakable control</summary><Typography component="p" id="unbreakable">{'supercalifragilistic'.repeat(8)}</Typography></details>
  </section>;
}
function Details() {
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(false);

  return <>
    <section id="semantics" aria-label="Native semantics">
      <Typography component="h1" variant="headlineLarge" id="semantic-h1">Semantic heading</Typography>
      <Typography component="h2" variant="labelSmall" id="semantic-h2">Small visual section heading</Typography>
      <Typography id="default-text">Default inline body</Typography>
      <Typography component="p" id="rich-text">Nested <strong>strong</strong> <b>bold</b> <em>emphasis</em> <i>italic</i> text.</Typography>
      <Typography component="strong" id="component-strong">Strong uses body role</Typography>{' '}
      <Typography component="em" id="component-em">Em keeps italic</Typography>
      <div className="inherit-parent" id="inherit-parent"><Typography variant="inherit" id="inherit-regular">Inherited metrics</Typography> <Typography variant="inherit" emphasized id="inherit-emphasized">Emphasis still inherits</Typography></div>
      <div className="native-actions">
        <Typography component="label" htmlFor="audit-input" id="native-label">Passenger name</Typography>
        <input id="audit-input" />
        <Typography component="a" href="#anchor-target" id="native-link" onClick={(e) => { e.preventDefault(); log('link'); }}>Native anchor</Typography>
        <Typography component="button" id="native-button" type="button" onClick={() => log('button')}>Native button</Typography>
        <Typography component="button" id="native-disabled" disabled onClick={() => log('disabled')}>Disabled native button</Typography>
        <Typography component={CustomLink} href="#custom" id="custom-link" title="Forwarded title" className="custom-link-class" ref={(node) => { (window as any).auditCustomRef = node; }} onClick={(e) => { e.preventDefault(); log('custom'); }}>Custom forwarded link</Typography>
      </div>
      <Typography id="prop-state" data-step={step} variant={roles[step % roles.length]} emphasized={step % 2 === 1}>Prop update {step}</Typography>
      <button id="step-button" onClick={() => setStep((n) => n + 1)}>Next typography props</button>
      <div id="anchor-target">Anchor destination</div>
      <div id="hidden-controls"><Typography hidden id="own-hidden-span">Typography hidden span</Typography><span hidden id="native-hidden-span">Native hidden span</span><Typography component="p" hidden id="own-hidden-p">Typography hidden paragraph</Typography><p hidden id="native-hidden-p">Native hidden paragraph</p><Typography component="button" hidden id="own-hidden-button">Typography hidden button</Typography><button hidden id="native-hidden-button">Native hidden button</button></div>
      <div id="plain-tab-controls"><label htmlFor="plain-input">Native Tab control</label><input id="plain-input"/><a id="plain-link" href="#plain">Plain anchor</a><button id="plain-button">Plain button</button></div>
    </section>
    <section id="themes" aria-label="Theme inheritance">
      <Typography component="h2" variant="titleLarge">Theme scopes</Typography>
      <Typography component="p" id="default-on-surface" color="onSurface">Current onSurface text</Typography>
      <ThemeProvider className="audit-custom color-box" colorScheme={scheme} id="custom-scope">
        <Typography component="p" variant="displaySmall" id="custom-brand">Brand family Georgia</Typography>
        <Typography component="p" id="custom-baseline">Independent baseline 19 / 29</Typography>
        <Typography component="p" emphasized id="custom-emphasized">Independent emphasized 21 / 31 / 600</Typography>
        <Typography component="p" color="primary" id="custom-primary">Named primary color</Typography>
        <ThemeProvider colorScheme="dark" className="color-box" id="nested-scope"><Typography component="p" color="onSurface" id="nested-dark-text">Nested dark inherited metrics</Typography></ThemeProvider>
      </ThemeProvider>
      <ThemeProvider className="audit-custom color-box" colorScheme="dark" id="reapplied-custom-scope"><Typography component="p" color="onSurface" id="reapplied-custom-dark">Explicit custom dark scope</Typography></ThemeProvider>
      <Typography component="p" id="after-custom">Default metrics after scope</Typography>
      <div style={{color:'rgb(12, 70, 110)', textAlign:'right'}}><Typography component="p" id="inherited-color">Inherited parent color and alignment</Typography></div>
      <SubpathTypography component="p" id="subpath-text">Subpath automatic CSS</SubpathTypography>
      <div id="all-colors" className="audit-custom" hidden>{Object.keys(customTheme.schemes.light).map((role) => <Typography key={role} color={role as any} data-color-role={role} component="p">{role}</Typography>)}</div>
    </section>
    <section id="integration" aria-label="Overlay text integration">
      <Typography component="h2" variant="titleLarge">Overlay composition</Typography>
      <button id="open-dialog" onClick={() => setOpen(true)}>Read text in dialog</button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle><Typography component="span" variant="titleLarge" id="dialog-title-type">Typography inside Dialog</Typography></DialogTitle>
        <DialogContent>
          <Typography component="p" id="dialog-text">{wrapText}</Typography>
          <Popover trigger={<button id="open-popover">Nested text</button>} aria-label="Nested typography">
            <Typography component="p" id="popover-text">{wrapText}</Typography>
            <Typography component="a" href="#nested" id="popover-link" onClick={(e) => {e.preventDefault(); log('nested');}}>Native link in popup</Typography>
            <PopoverClose variant="text">Close nested</PopoverClose>
          </Popover>
        </DialogContent>
        <DialogActions><button onClick={() => setOpen(false)}>Close reading</button></DialogActions>
      </Dialog>
    </section>
  </>;
}
createRoot(document.getElementById('root')!).render(
  <>
    <aside aria-label="Unscoped fallback"><Typography component="p" id="outside-provider">Outside provider fallback text</Typography></aside>
    <ThemeProvider colorScheme={scheme} dir={direction} className={params.get("custom") === "true" ? "audit-page color-box audit-custom" : "audit-page color-box"} data-harness-version="typography-v4">
      <main>{view === 'scale' ? <Scale /> : view === 'boundary' ? <Boundary /> : <Details />}</main>
    </ThemeProvider>
  </>,
);
