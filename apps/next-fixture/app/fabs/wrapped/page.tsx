import { FabMenu, FabMenuItem, ThemeProvider } from '@flaut-travel/react-md3e';

const icon = (
  <svg viewBox="0 0 24 24">
    <path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" />
  </svg>
);

export default function WrappedActionsPage() {
  return (
    <ThemeProvider>
      <div style={{ position: 'fixed', bottom: 16, insetInlineEnd: 16 }}>
        <FabMenu label="Actions" icon={icon}>
          <FabMenuItem icon={icon}>{'W'.repeat(52)}</FabMenuItem>
          <FabMenuItem icon={icon}>Watch weather warnings while waiting for your flight</FabMenuItem>
        </FabMenu>
      </div>
    </ThemeProvider>
  );
}
