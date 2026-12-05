import { useEffect, useState } from 'react';
import { InitColorSchemeScript } from '@flaut-travel/react-md3e/init-color-scheme-script';

interface NonceHydrationFixtureProps {
  readonly nonce: string | undefined;
  readonly storageKey: string;
  readonly siblingLabel?: string;
}

/** A development SSR consumer, not a new library client boundary. */
export function NonceHydrationFixture({ nonce, storageKey, siblingLabel = 'same' }: NonceHydrationFixtureProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.body.dataset.hydrated = 'true';
  }, []);

  return (
    <>
      <InitColorSchemeScript {...(nonce === undefined ? {} : { nonce })} storageKey={storageKey} />
      <button type="button" data-label={siblingLabel} onClick={() => setCount((value) => value + 1)}>
        Count {count}
      </button>
    </>
  );
}
