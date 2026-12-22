'use client';

import { useState } from 'react';
import type { RefObject } from 'react';
import type { SearchBarProps, SearchChangeReason } from '../../components/search/search-bar/search-bar.types';
import { useFormReset } from './use-form-reset.hook';

/** Query state and native form reset; independent from search fetching or result selection. */
export function useSearchValue(
  value: string | undefined,
  defaultValue: string | undefined,
  inputRef: RefObject<HTMLInputElement | null>,
  onChange: SearchBarProps['onChange'],
) {
  const [localValue, setLocalValue] = useState(defaultValue ?? '');

  useFormReset(
    () => inputRef.current,
    () => {
      if (value === undefined) {
        setLocalValue(defaultValue ?? '');
      }
    },
  );

  const changeValue = (event: Event, next: string, reason: SearchChangeReason) => {
    if (value === undefined) {
      setLocalValue(next);
    }

    onChange?.(event, next, reason);
  };

  return { query: value ?? localValue, changeValue };
}
