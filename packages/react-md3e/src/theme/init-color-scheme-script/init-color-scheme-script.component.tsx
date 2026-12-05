import type { InitColorSchemeScriptProps } from './init-color-scheme-script.types';
import { documentScheme } from './init-color-scheme-script.styles';

/** Restore the document preference before content paints; no client boundary or theme context. */
export function InitColorSchemeScript({
  storageKey = 'md3e-mode',
  defaultMode = 'system',
  nonce,
}: InitColorSchemeScriptProps = {}) {
  if (defaultMode !== 'light' && defaultMode !== 'dark' && defaultMode !== 'system') {
    throw new TypeError('defaultMode must be light, dark, or system.');
  }

  if (typeof storageKey !== 'string') {
    throw new TypeError('storageKey must be a string.');
  }

  // Script data must not terminate the HTML script element, including in custom storage keys.
  const options = JSON.stringify({ storageKey, defaultMode }).replace(
    /[<>&\u2028\u2029]/g,
    (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`,
  );
  const script = `(function(){var o=${options};var m=o.defaultMode;try{var s=localStorage.getItem(o.storageKey);if(s==='light'||s==='dark'||s==='system'){m=s;}}catch(e){}var r=document.documentElement;r.setAttribute('data-color-scheme',m);r.style.colorScheme=m==='system'?'light dark':m;})();`;

  // The code is library-owned; interpolated configuration is escaped JSON, never executable input.
  return (
    <script
      className={documentScheme}
      // Early React 19 compares CSP-hidden nonce attributes; keep ordinary diagnostics without a nonce.
      suppressHydrationWarning={Boolean(nonce)}
      nonce={nonce}
      data-md3-color-scheme-init=""
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
