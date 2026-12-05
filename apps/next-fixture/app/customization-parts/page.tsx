import { SideSheet, sideSheetTokens, ThemeProvider } from '@flaut-travel/react-md3e';
import type { ComponentStyle } from '@flaut-travel/react-md3e';
import { TextField } from '@flaut-travel/react-md3e/text-field';

const inherited: ComponentStyle = {
  [sideSheetTokens.actionsGap]: '13px',
  [sideSheetTokens.actionsPadding]: '9px 11px 15px',
};

function actionSheet(id: string, style?: ComponentStyle) {
  return (
    <SideSheet
      variant="standard"
      defaultOpen
      showCloseButton={false}
      actions={<button type="button">Apply</button>}
      slotProps={{ root: { 'data-testid': id, style }, paper: { 'aria-label': `${id} sheet` } }}
    >
      Details
    </SideSheet>
  );
}

export default function CustomizationPartsPage() {
  return (
    <ThemeProvider colorScheme="light">
      <main>
        <h1>Native part customization</h1>
        <section className="fixture-row">
          {(['outlined', 'filled'] as const).map((variant) => (
            <TextField
              key={variant}
              variant={variant}
              error
              label={`${variant} error`}
              defaultValue="Lisbon"
              slotProps={{ root: { 'data-testid': `error-${variant}` } }}
            />
          ))}
        </section>
        {actionSheet('actions-default')}
        <section style={inherited}>{actionSheet('actions-inherited')}</section>
        <section style={inherited}>
          {actionSheet('actions-local', {
            [sideSheetTokens.actionsGap]: '17px',
            [sideSheetTokens.actionsPadding]: '7px 19px 21px',
          })}
        </section>
      </main>
    </ThemeProvider>
  );
}
