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
    const bodies = new Set<HTMLElement>();

    for (const { target } of entries) {
      const body = target.closest<HTMLElement>(selector);

      if (body?.parentElement === paper) {
        bodies.add(body);
      }
    }

    for (const body of bodies) {
      if (managed.has(body) || !body.hasAttribute('tabindex')) {
        const overflowing = body.scrollHeight > body.clientHeight;

        // Removing tabindex from the focused body would drop focus out of the modal.
        if (overflowing || body.matches(':focus')) {
          body.tabIndex = overflowing ? 0 : -1;
          managed.add(body);
        } else {
          release(body);
        }
      }
    }

    // Ignore our writes. Later consumer changes to tabIndex take precedence.
    changes.takeRecords();
  });

  function releaseAfterBlur({ target }: FocusEvent) {
    if (target instanceof HTMLElement && target.tabIndex === -1) {
      release(target);
    }
  }

  // In a fixed-size scrollport only the contents may resize, e.g. when an image loads.
  function observeBody(body: Element) {
    sizes.observe(body);

    for (const child of body.children) {
      sizes.observe(child);
    }
  }

  // Streamed text can change scrollHeight without resizing the scrollport.
  changes = new MutationObserver((records) => {
    for (const { target, type, addedNodes, removedNodes } of records) {
      if (type === 'childList' && target === paper) {
        for (const child of removedNodes) {
          if (child instanceof HTMLElement && child.matches(selector)) {
            sizes.unobserve(child);

            for (const part of child.children) {
              sizes.unobserve(part);
            }

            release(child);
          }
        }

        for (const child of addedNodes) {
          if (child instanceof HTMLElement && child.matches(selector)) {
            observeBody(child);
          }
        }
      } else {
        const element: Element | null = target instanceof Element ? target : target.parentElement;
        const body: HTMLElement | null | undefined = element?.closest<HTMLElement>(selector);

        if (body?.parentElement === paper && (type !== 'attributes' || target === body)) {
          if (type === 'attributes') {
            managed.delete(body);
          }

          if (target === body && type === 'childList') {
            for (const child of removedNodes) {
              if (child instanceof Element) {
                sizes.unobserve(child);
              }
            }

            for (const child of addedNodes) {
              if (child instanceof Element) {
                sizes.observe(child);
              }
            }
          }

          sizes.unobserve(body);
          sizes.observe(body);
        }
      }
    }
  });

  for (const body of paper.querySelectorAll(`:scope > ${selector}`)) {
    observeBody(body);
  }

  changes.observe(paper, { childList: true, subtree: true, characterData: true, attributeFilter: ['tabindex'] });
  paper.addEventListener('focusout', releaseAfterBlur);

  return () => {
    paper.removeEventListener('focusout', releaseAfterBlur);
    changes.disconnect();
    sizes.disconnect();
    managed.forEach(release);
  };
}
