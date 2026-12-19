'use client';

import { useCallback, useState } from 'react';

/**
 * Mirror native fieldset disabling on interaction proxies, including portaled editors.
 * Inspect the ancestors, not input.matches(':disabled'): Base UI also writes our
 * effective disabled state to the input, which would latch it on after re-enabling.
 */
export function useFieldsetDisabled(explicit = false) {
  const [inherited, setInherited] = useState(false);
  const fieldsetRef = useCallback((control: HTMLElement | null) => {
    if (!control) {
      return undefined;
    }

    const ancestors: HTMLFieldSetElement[] = [];
    let fieldset = control.parentElement?.closest('fieldset');

    while (fieldset) {
      ancestors.push(fieldset);
      fieldset = fieldset.parentElement?.closest('fieldset');
    }

    const update = () => {
      setInherited(
        ancestors.some(
          (ancestor) => ancestor.disabled && !ancestor.querySelector(':scope > legend')?.contains(control),
        ),
      );
    };

    update();

    if (ancestors.length) {
      const observer = new MutationObserver(update);

      for (const ancestor of ancestors) {
        // Direct children also matter: the first legend can change without a disabled attribute change.
        observer.observe(ancestor, { attributeFilter: ['disabled'], childList: true });
      }

      return () => observer.disconnect();
    }

    return undefined;
  }, []);

  return { disabled: explicit || inherited, fieldsetRef };
}
