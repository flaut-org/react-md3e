import { hydrateRoot } from 'react-dom/client';
import { NonceHydrationFixture } from './nonce-hydration.fixture';

const root = document.getElementById('hydration-root');
const bootstrap = document.querySelector<HTMLScriptElement>('script[data-md3-color-scheme-init]');

if (!root || !bootstrap) {
  throw new Error('Missing server-rendered hydration fixture.');
}

hydrateRoot(
  root,
  <NonceHydrationFixture
    nonce={bootstrap.nonce || undefined}
    storageKey={document.body.dataset.mismatchedScript === 'true' ? 'changed-client-key' : 'nonce-review-mode'}
    siblingLabel={document.body.dataset.mismatchedSibling === 'true' ? 'changed-client-label' : 'same'}
  />,
);
