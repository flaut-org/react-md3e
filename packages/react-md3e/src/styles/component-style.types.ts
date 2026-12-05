import type { CSSProperties } from 'react';

/** Native CSS plus explicit custom-property syntax; ordinary property names remain checked. */
export type ComponentStyle = CSSProperties & Readonly<Partial<Record<`--${string}`, string | number>>>;
