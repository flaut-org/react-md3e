import type { SplitButtonProps, SplitButtonActionProps, SplitButtonMenuButtonProps } from '@flaut-travel/react-md3e';

type Expect<T extends true> = T;
type NoRootComponent = Expect<'component' extends keyof SplitButtonProps ? false : true>;
type NoPrimaryComponent = Expect<'component' extends keyof SplitButtonActionProps ? false : true>;
type NoTrailingComponent = Expect<'component' extends keyof SplitButtonMenuButtonProps ? false : true>;
type RootHiddenAccepted = Expect<'hidden' extends keyof SplitButtonProps ? true : false>;
type PrimaryHiddenAccepted = Expect<'hidden' extends keyof SplitButtonActionProps ? true : false>;
type TrailingHiddenAccepted = Expect<'hidden' extends keyof SplitButtonMenuButtonProps ? true : false>;

const rootHidden: Partial<SplitButtonProps> = { hidden: true };
const primaryHidden: SplitButtonActionProps = { hidden: true };
const trailingHidden: SplitButtonMenuButtonProps = { hidden: true };
