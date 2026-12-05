'use client';

import { useSyncExternalStore } from 'react';
import type { ColorSchemePreference } from '@flaut-travel/react-md3e';

const eventName = 'md3e-fixture-preference';

function subscribe(listener: () => void) {
  window.addEventListener(eventName, listener);

  return () => window.removeEventListener(eventName, listener);
}

function getPreference(): ColorSchemePreference {
  const mode = document.documentElement.dataset.colorScheme;

  return mode === 'light' || mode === 'dark' ? mode : 'system';
}

function getServerPreference() {
  return undefined;
}

function setPreference(mode: ColorSchemePreference) {
  const root = document.documentElement;

  root.dataset.colorScheme = mode;
  root.style.colorScheme = mode === 'system' ? 'light dark' : mode;

  try {
    localStorage.setItem('md3e-fixture-mode', mode);
  } catch {
    // The chosen appearance remains usable without persistence.
  }

  window.dispatchEvent(new Event(eventName));
}

/** The consumer owns interactions; mounting reads the bootstrap without writing over it. */
export function ThemePreferenceControls() {
  const mode = useSyncExternalStore(subscribe, getPreference, getServerPreference);

  return (
    <section aria-label="Document appearance">
      <p>
        Preference: <output data-testid="theme-preference">{mode ?? 'Waiting for hydration'}</output>
      </p>
      {(['light', 'dark', 'system'] as const).map((preference) => (
        <button key={preference} type="button" onClick={() => setPreference(preference)}>
          Use {preference}
        </button>
      ))}
    </section>
  );
}
