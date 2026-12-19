import { dialogContentClasses } from './dialog-content/dialog-content.classes';

const selector = `.${dialogContentClasses.root}`;

/** Let Base UI choose initial focus before the first resize delivery adds scroll stops. */
export function observeDialogContent(paper: HTMLElement | null) {
  if (!paper) {
    return undefined;
  }

  const managed = new Set<HTMLElement>();

  function release(body: HTMLElement) {
    if (managed.delete(body)) {
      body.removeAttribute('tabindex');
    }
  }

  let changes: MutationObserver;
  const sizes = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      const body = target as HTMLElement;

      if (body.scrollHeight <= body.clientHeight) {
        release(body);
      } else if (!body.hasAttribute('tabindex')) {
        body.tabIndex = 0;
        managed.add(body);
      }
    }

    // Ignore our writes. Later consumer changes to tabIndex take precedence.
    changes.takeRecords();
  });

  // Streamed text can change scrollHeight without resizing the scrollport.
  changes = new MutationObserver((records) => {
    for (const { target, type, addedNodes, removedNodes } of records) {
      if (type === 'childList' && target === paper) {
        for (const child of removedNodes) {
          if (child instanceof HTMLElement) {
            sizes.unobserve(child);
            release(child);
          }
        }

        for (const child of addedNodes) {
          if (child instanceof HTMLElement && child.matches(selector)) {
            sizes.observe(child);
          }
        }
      } else {
        const element: Element | null = target instanceof Element ? target : target.parentElement;
        const body: HTMLElement | null | undefined = element?.closest<HTMLElement>(selector);

        if (body?.parentElement === paper && (type !== 'attributes' || target === body)) {
          if (type === 'attributes') {
            managed.delete(body);
          }

          sizes.unobserve(body);
          sizes.observe(body);
        }
      }
    }
  });

  for (const body of paper.querySelectorAll(`:scope > ${selector}`)) {
    sizes.observe(body);
  }

  changes.observe(paper, { childList: true, subtree: true, characterData: true, attributeFilter: ['tabindex'] });

  return () => {
    changes.disconnect();
    sizes.disconnect();
    managed.forEach(release);
  };
}
