import type { ColorSchemePreference } from '../theme.types';

export interface InitColorSchemeScriptProps {
  /** Browser storage key shared with the consumer's preference controls. Defaults to md3e-mode. */
  readonly storageKey?: string;
  /** Fallback when storage is missing, invalid or inaccessible. Defaults to system. */
  readonly defaultMode?: ColorSchemePreference;
  /** Per-response nonce for applications with a Content Security Policy. */
  readonly nonce?: string;
}
