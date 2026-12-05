/** Stable semantic classes. See docs/slots/list.md. */
export const listClasses = {
  root: 'md3e-List-root',
  standard: 'md3e-List-standard',
  segmented: 'md3e-List-segmented',
  disablePadding: 'md3e-List-disablePadding',
  selectionNone: 'md3e-List-selectionNone',
  selectionSingle: 'md3e-List-selectionSingle',
  selectionMultiple: 'md3e-List-selectionMultiple',
  disabled: 'md3e-List-disabled',
  readOnly: 'md3e-List-readOnly',
  controlStart: 'md3e-List-controlStart',
  controlEnd: 'md3e-List-controlEnd',
  indicatorRadio: 'md3e-List-indicatorRadio',
  indicatorCheckbox: 'md3e-List-indicatorCheckbox',
  indicatorCheckmark: 'md3e-List-indicatorCheckmark',
} as const;

export type ListClassKey = keyof typeof listClasses;
