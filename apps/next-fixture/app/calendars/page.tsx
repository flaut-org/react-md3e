import Link from 'next/link';
import { Calendar, RangeCalendar, ThemeProvider } from '@flaut-travel/react-md3e';
import { CalendarDemo } from './calendar-demo/calendar-demo.component';

export default function CalendarsPage() {
  return (
    <ThemeProvider colorScheme="light">
      <main style={{ overflowX: 'auto' }}>
        <h1>Material calendars</h1>
        <section>
          <h2>Server-rendered calendars</h2>
          <div className="fixture-row">
            <Calendar
              defaultValue="2024-02-29"
              today="2024-02-29"
              readOnly
              slotProps={{
                root: {
                  'aria-label': 'Server calendar',
                },
              }}
            />
            <Calendar
              defaultValue="2024-02-29"
              today="2024-02-29"
              disabled
              slotProps={{
                root: {
                  'aria-label': 'Disabled calendar',
                },
              }}
            />
          </div>
          <RangeCalendar
            defaultValue={['2024-02-27', '2024-03-04']}
            today="2024-02-29"
            readOnly
            slotProps={{
              root: {
                'aria-label': 'Server range',
              },
            }}
          />
        </section>
        <Link href="/date-pickers">Date fields and docked/modal pickers</Link>
        <CalendarDemo />
        <section>
          <h2>Locale, direction and date boundaries</h2>
          <div className="fixture-row">
            <Calendar
              locale="uk-UA"
              defaultValue="2024-03-15"
              today="2024-03-15"
              slotProps={{
                root: {
                  'aria-label': 'Ukrainian calendar',
                },
              }}
            />
            <Calendar
              locale="ar-EG"
              defaultValue="2024-03-15"
              today="2024-03-15"
              slotProps={{
                root: {
                  'aria-label': 'Arabic calendar',
                  'dir': 'rtl',
                },
              }}
            />
            <Calendar
              timezone="America/Los_Angeles"
              value="2024-03-01T01:30:00Z"
              today="2024-02-29"
              slotProps={{
                root: {
                  'aria-label': 'Zoned calendar',
                },
              }}
            />
          </div>
          <Calendar
            referenceDate="2024-02-15"
            today="2024-02-29"
            locale="en-GB"
            fixedWeekNumber={6}
            showDaysOutsideCurrentMonth
            displayWeekNumber
            slotProps={{
              root: {
                'aria-label': 'Weeks calendar',
              },
            }}
          />
        </section>
        <ThemeProvider colorScheme="dark">
          <h2>Dark theme</h2>
          <Calendar
            defaultValue="2024-02-29"
            today="2024-02-29"
            slotProps={{
              root: {
                'aria-label': 'Dark calendar',
              },
            }}
          />
        </ThemeProvider>
        <Link href="/">Back to components</Link>
      </main>
    </ThemeProvider>
  );
}
