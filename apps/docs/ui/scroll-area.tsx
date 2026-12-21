'use client';

import type { ReactNode } from 'react';

function syncTabStop(element: HTMLElement | null) {
  if (!element) {
    return undefined;
  }

  const update = () => {
    if (element.scrollWidth > element.clientWidth) {
      element.setAttribute('tabindex', '0');
    } else {
      element.removeAttribute('tabindex');
    }
  };
  const observer = new ResizeObserver(update);

  observer.observe(element);

  if (element.firstElementChild) {
    observer.observe(element.firstElementChild);
  }

  update();

  return () => observer.disconnect();
}

export function CodeArea({ children }: { children: ReactNode }) {
  return <pre ref={syncTabStop}>{children}</pre>;
}

export function TableArea({ children }: { children: ReactNode }) {
  return (
    <div className="table-scroll" ref={syncTabStop}>
      {children}
    </div>
  );
}
