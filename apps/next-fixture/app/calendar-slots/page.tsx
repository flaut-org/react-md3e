import { ThemeProvider } from '@flaut-travel/react-md3e';
import { CalendarSlotsDemo } from './calendar-slots-demo/calendar-slots-demo.component';
import { CalendarTargetDemo } from './calendar-target-demo/calendar-target-demo.component';

export default function Page() {
  return (
    <ThemeProvider colorScheme="light">
      <main style={{ maxWidth: 'none' }}>
        <h1>Calendar slots</h1>
        <CalendarSlotsDemo />
        <CalendarTargetDemo />
      </main>
    </ThemeProvider>
  );
}
