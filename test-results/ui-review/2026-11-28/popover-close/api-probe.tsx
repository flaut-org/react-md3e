import type { PopoverCloseProps } from '@flaut-travel/react-md3e/popover';
const ordinary: PopoverCloseProps = { type: 'submit', form: 'f', hidden: true, name: 'done', value: 'yes' };
const nonNative: PopoverCloseProps = { component: 'div' };
const forwardingFunction: PopoverCloseProps = { component: (props: object) => null };
void ordinary;
void nonNative;
void forwardingFunction;
