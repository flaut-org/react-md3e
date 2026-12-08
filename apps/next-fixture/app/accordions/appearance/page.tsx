import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  ThemeProvider,
  accordionTokens,
} from '@flaut-travel/react-md3e';
import type { ComponentStyle } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { ControlledAccordionPanels } from './controlled-panels/controlled-panels.component';
import './appearance.css';

const schemes = {
  expressive: createTheme({ motionScheme: 'expressive' }),
  standard: createTheme({ motionScheme: 'standard' }),
};
const systemMotion: ComponentStyle = {
  '--md-sys-motion-spring-default-spatial-duration': '720ms',
  '--md-sys-motion-spring-default-spatial-easing': 'cubic-bezier(0.2, 0, 0, 1)',
  '--md-sys-motion-spring-fast-effects-duration': '230ms',
  '--md-sys-motion-spring-fast-effects-easing': 'ease-in-out',
};
const componentMotion: ComponentStyle = { ...systemMotion, [accordionTokens.heightTransition]: '180ms ease-in' };
const customShape: ComponentStyle = { [accordionTokens.shape]: '20px' };
const longEffects: ComponentStyle = {
  '--md-sys-motion-spring-default-spatial-duration': '120ms',
  '--md-sys-motion-spring-fast-effects-duration': '600ms',
};

function Panels({
  prefix,
  outlined = false,
  square = false,
}: {
  readonly prefix: string;
  readonly outlined?: boolean;
  readonly square?: boolean;
}) {
  return (
    <div data-testid={prefix}>
      {[1, 2, 3].map((index) => (
        <Accordion
          key={index}
          data-testid={`${prefix}-${index}`}
          variant={outlined ? 'outlined' : 'elevation'}
          square={square}
        >
          <AccordionSummary
            expandIcon={
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="m7 10 5 5 5-5-1.4-1.4L12 12.2 8.4 8.6Z" />
              </svg>
            }
          >
            Panel {index}
          </AccordionSummary>
          <AccordionDetails>
            <p>I am content for panel {index}.</p>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}

export default function AccordionAppearancePage() {
  return (
    <ThemeProvider colorScheme="light">
      <main className="accordion-appearance">
        <h1>Accordion appearance</h1>
        {(['expressive', 'standard'] as const).map((scheme) => (
          <ThemeProvider key={`switch-${scheme}`} theme={schemes[scheme]}>
            <section>
              <h2>Controlled {scheme} switch</h2>
              <ControlledAccordionPanels prefix={`switch-${scheme}`} />
            </section>
          </ThemeProvider>
        ))}
        <ThemeProvider theme={schemes.standard}>
          <section style={longEffects}>
            <h2>Longer effects than geometry</h2>
            <ControlledAccordionPanels prefix="switch-long-effects" unmountOnExit />
          </section>
        </ThemeProvider>
        <section>
          <h2>Adjacent panels</h2>
          <Panels prefix="adjacent" />
        </section>
        <section>
          <h2>Outlined panels</h2>
          <Panels prefix="outlined" outlined />
        </section>
        <section>
          <h2>Square panels</h2>
          <Panels prefix="square" square />
        </section>
        <section dir="rtl" style={customShape}>
          <h2>RTL custom shape</h2>
          <Panels prefix="rtl-shape" />
        </section>
        <ThemeProvider colorScheme="dark">
          <section>
            <h2>Dark panels</h2>
            <Panels prefix="dark-adjacent" />
          </section>
        </ThemeProvider>
        {(['expressive', 'standard'] as const).map((scheme) => (
          <ThemeProvider key={scheme} theme={schemes[scheme]}>
            <section>
              <h2>{scheme} motion</h2>
              <Panels prefix={`motion-${scheme}`} />
            </section>
          </ThemeProvider>
        ))}
        <ThemeProvider theme={schemes.standard}>
          <section style={systemMotion}>
            <h2>Inherited system motion</h2>
            <Panels prefix="motion-system" />
          </section>
        </ThemeProvider>
        <ThemeProvider theme={schemes.expressive}>
          <section style={componentMotion}>
            <h2>Component motion override</h2>
            <Panels prefix="motion-component" />
          </section>
        </ThemeProvider>
        <section>
          <h2>Standalone panel</h2>
          <Accordion data-testid="standalone">
            <AccordionSummary>Standalone</AccordionSummary>
            <AccordionDetails>Standalone content</AccordionDetails>
          </Accordion>
        </section>
        <section data-testid="run-boundary">
          <h2>Separate runs</h2>
          <Accordion data-testid="boundary-first">
            <AccordionSummary>First run</AccordionSummary>
            <AccordionDetails>First body</AccordionDetails>
          </Accordion>
          <p>A non-Accordion sibling separates the runs.</p>
          <Accordion data-testid="boundary-second">
            <AccordionSummary>Second run</AccordionSummary>
            <AccordionDetails>Second body</AccordionDetails>
          </Accordion>
        </section>
      </main>
    </ThemeProvider>
  );
}
