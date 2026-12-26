import defaultTheme from '../theme/default-theme.generated.json';
import { motionDuration } from './theme-tokens';

export const conditionalMotion = '@supports (color: if(style(--motion): red; else: blue))';

export function builtInMotion(
  profile: 'default-spatial' | 'fast-spatial' | 'fast-effects',
  direct: string,
  fallback: string,
) {
  const token = `--md-sys-motion-spring-${profile}-easing`;
  const reference = `--_md3e-${profile}-reference`;

  return `if((not style(${token})) or style(${token}: var(${reference})): ${direct}; else: ${fallback})`;
}

export function boundedEasing(speed: 'default' | 'fast') {
  const bounded = `--_md3e-${speed}-spatial-bounded` as const;

  return `var(${bounded}, ${defaultTheme.cssVariables[bounded]})`;
}

export const panelDuration = `calc(${motionDuration('spatial', 'default')} * var(--drawer-swipe-strength, 1))`;

export function panelTransition(fallback: string) {
  const timing = `${panelDuration} ${boundedEasing('default')}`;

  return builtInMotion('default-spatial', `transform ${timing}, translate ${timing}`, fallback);
}
