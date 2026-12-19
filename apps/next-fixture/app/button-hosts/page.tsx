'use client';

import { createElement, forwardRef, useState } from 'react';
import type { ComponentPropsWithoutRef, HTMLAttributes } from 'react';
import { Button, NavigationBar, NavigationItem, ThemeProvider } from '@flaut-travel/react-md3e';

const Div = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>((props, ref) => <div {...props} ref={ref} />);
const Native = forwardRef<HTMLButtonElement, ComponentPropsWithoutRef<'button'>>((props, ref) => (
  <button type="button" {...props} ref={ref} />
));
const Router = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<'a'>>(({ children, ...props }, ref) => (
  <a {...props} ref={ref}>
    {children}
  </a>
));
const Dynamic = forwardRef<HTMLElement, HTMLAttributes<HTMLElement> & { asButton: boolean }>(
  ({ asButton, ...props }, ref) => createElement(asButton ? 'button' : 'div', { ...props, ref }),
);

function markHost(node: HTMLElement | null) {
  if (node) {
    node.setAttribute('data-host', node.localName);

    return () => node.removeAttribute('data-host');
  }

  return undefined;
}

export default function ButtonHosts() {
  const [clicks, setClicks] = useState(0);
  const [submits, setSubmits] = useState(0);
  const [native, setNative] = useState(false);
  const root = { ref: markHost, onClick: () => setClicks((count) => count + 1) };

  return (
    <ThemeProvider>
      <main>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSubmits((count) => count + 1);
          }}
        >
          <div className="fixture-row">
            <Button component="div" slotProps={{ root }}>
              Intrinsic
            </Button>
            <Button component={Div} slotProps={{ root: { ...root, 'title': 'Forwarded', 'data-order': 2 } }}>
              Forwarded
            </Button>
            <Button component="div" disabled slotProps={{ root }}>
              Unavailable
            </Button>
            <Button slots={{ root: Div }} disabled slotProps={{ root }}>
              Disabled
            </Button>
            <Button component={Div} loading slotProps={{ root }}>
              Loading
            </Button>
            <Button component={Native} slotProps={{ root: { ...root, type: 'submit' } }}>
              Submit
            </Button>
          </div>
          <NavigationBar slotProps={{ root: { 'aria-label': 'Destinations' } }}>
            <NavigationItem component="div" value="one" slotProps={{ root }}>
              First
            </NavigationItem>
            <NavigationItem component={Div} value="two" slotProps={{ root }}>
              Second
            </NavigationItem>
            <NavigationItem component="div" value="three" disabled slotProps={{ root }}>
              Locked
            </NavigationItem>
            <NavigationItem slots={{ root: Div }} value="four" disabled slotProps={{ root }}>
              Blocked
            </NavigationItem>
            <NavigationItem component={Native} value="five" slotProps={{ root }}>
              Fifth
            </NavigationItem>
          </NavigationBar>
          <div className="fixture-row">
            <Button component={Dynamic} slotProps={{ root: { ...root, asButton: native } }}>
              Dynamic
            </Button>
            <button type="button" onClick={() => setNative(!native)}>
              Swap host
            </button>
            <Button component={Router} href="#route" slotProps={{ root }}>
              Route
            </Button>
          </div>
          <NavigationBar iconPosition="start" slotProps={{ root: { 'aria-label': 'Links' } }}>
            <NavigationItem component={Router} href="#destination" slotProps={{ root }}>
              Destination
            </NavigationItem>
            <NavigationItem component="a" href="#account" slotProps={{ root }}>
              Account
            </NavigationItem>
            <NavigationItem href="#trips" slotProps={{ root }}>
              Trips
            </NavigationItem>
          </NavigationBar>
          <Button component={Div} slotProps={{ root: { ...root, hidden: true, id: 'hidden-host' } }}>
            Hidden
          </Button>
        </form>
        <output data-testid="counts">
          {clicks}:{submits}
        </output>
      </main>
    </ThemeProvider>
  );
}
