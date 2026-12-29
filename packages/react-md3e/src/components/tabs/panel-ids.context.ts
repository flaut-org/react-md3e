'use client';

import { createContext } from 'react';
import type { TabValue } from './tabs.types';

export const PanelIdsContext = createContext<ReadonlyMap<TabValue, string>>(new Map());
export const RegisterPanelContext = createContext<((value: TabValue, id: string) => () => void) | null>(null);
