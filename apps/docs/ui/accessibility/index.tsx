import { RouterLink as Link } from '@/ui/router-link';
import { getParts, sections, splitGuide } from '@/lib/content';
import { MarkdownArticle } from '../markdown';

const guidance: Record<string, string[]> = {
  'button': [
    'Use a verb that describes the action, such as **Save changes**. For navigation, set `href` so the browser exposes a link.',
    'A native button responds to **Enter** and **Space**. Keep the focus ring visible, even when you disable the ripple.',
    'For a toggle, keep the label stable and update `selected`. The button reports the selection through `aria-pressed`. Omit `selected` for a regular action. Text buttons do not support selection.',
    'During a request, set `loading` without removing the label. The button retains its name, reports `aria-busy`, and blocks activation.',
  ],
  'icon-button': [
    "Give the action a nonempty name with `slotProps.root['aria-label']` or point `aria-labelledby` to visible text. Describe the action, not the icon.",
    'For a toggle, keep the name stable and use `selected` to expose the pressed state.',
  ],
  'button-group': [
    'Name the group with `aria-label` or `aria-labelledby` in `slotProps.root`. Give each child a distinct label and `value`.',
    'In selection modes, use the arrow keys to move focus and **Enter** or **Space** to activate a choice. Use `selectionMode="none"` for independent actions.',
  ],
  'split-button': [
    'Label the primary action and give the trailing button a separate `menuButtonLabel`, such as **More send options**. For an icon-only primary action, supply `aria-label` in `slotProps.button`.',
    'Check that opening the menu does not run the primary action.',
  ],
  'segmented-button': [
    'Name the group through `slotProps.root`. Give each icon-only segment a name of its own.',
    'Use single selection for mutually exclusive choices and multiple selection for independent options. Keep a visible selection indicator in addition to color.',
  ],
  'fab': [
    'Name an icon-only Fab with `aria-label` or `aria-labelledby` in `slotProps.root`. Keep an ExtendedFab named when its label collapses.',
    'For FabMenu, use distinct `label` and `closeLabel` text to describe the two actions.',
  ],
  'text-field': [
    'Prefer a visible `label`. If you omit it, put `aria-label` or `aria-labelledby` on `slotProps.htmlInput`, not the outer wrapper.',
    'Set `error` and replace `helperText` with a correction. The helper becomes an alert and stays linked to the input. Avoid changing it on every keystroke.',
  ],
  'autocomplete': [
    'Label the field and use `getOptionLabel` to provide readable text for object options. Keep option labels distinct.',
    'When you supply `renderInput`, forward the provided props and refs. Keyboard focus stays in the input while the highlighted option changes.',
  ],
  'checkbox': [
    "Wrap the checkbox in a `label` or match the label's `htmlFor` to `slotProps.input.id`. Use `aria-describedby` on the visible root to associate an error message.",
    'Use `indeterminate` for a mixed selection. Clear that flag in the application when the user selects or clears all options.',
  ],
  'radio': [
    'Give RadioGroup a name through `slotProps.root`. Label each Radio separately and give each option a unique string `value`.',
    "Control selection with the group's `value` and `onChange`, not with individual checked states.",
  ],
  'switch': [
    'Use a stable label such as **Email notifications**. Do not change the label to describe the next action. The switch exposes its current state.',
    'For an unavailable setting, use `readOnly` to preserve focus or `disabled` to remove the switch from the tab order.',
  ],
  'slider': [
    'Name a single slider with `label`. For a range, use `getAriaLabel` to distinguish the minimum and maximum handles.',
    'If a number needs units or a different spoken format, use `getAriaValueText`. Mark labels do not replace the accessible name.',
  ],
  'date-pickers': [
    'Label the field and make the expected date format clear. **Alt+Arrow Down** opens the picker from the field. **Enter** or **Space** activates the calendar button.',
    'Keep the input mode usable on small screens. When the calendar cannot fit, the picker can fall back to numeric entry.',
  ],
  'calendar': [
    'Name the calendar group through `slotProps.root`. Localize the navigation labels with `localeText`. The month heading names the grid.',
    'Arrow keys move focus without changing the selected date. **Page Up** and **Page Down** change months. **Enter** or **Space** selects a day.',
  ],
  'search': [
    'Supply a nonempty `label` that describes what people can search. The placeholder can give an example, but it does not replace that name.',
    'Name custom actions and localize `clearText`. Check that keyboard dismissal returns focus to the search bar.',
  ],
  'chip': [
    'Name a ChipSet through `slotProps.root`. Keep interactive controls outside chip labels and decorative icon slots.',
    'For a removable chip with a complex label, set `deleteLabel` to identify the item. The remove button is separate from the primary action.',
  ],
  'app-bar': [
    'Use a heading element for the title if it introduces the page. If the page already has a heading, a text title is enough.',
    'Name icon-only navigation and action buttons. When the bar hides on scroll, check that keyboard focus reveals the focused action.',
  ],
  'navigation': [
    'Give each bar, rail, or drawer a distinct landmark name through `slotProps.root`. Use short destination labels and keep icons decorative.',
    'The current item exposes `aria-current="page"`. For links, match the selected value to the current route rather than keyboard focus.',
  ],
  'tabs': [
    'Name TabList and give each icon-only Tab an accessible name. Match each Tab to a TabPanel with the same `value`.',
    'By default, arrow keys move focus and **Enter** or **Space** selects the tab. Enable `selectionFollowsFocus` only when panels can appear without delay.',
  ],
  'breadcrumbs': [
    'Label the navigation landmark through `slotProps.root`. Mark the current page yourself with `aria-current="page"`.',
    'Use descriptive labels for ancestor links. Keep separators decorative and check that every destination remains reachable in a narrow layout.',
  ],
  'link': [
    'Use text that identifies the destination. Set the native `href` through `slotProps.root`. If the link opens a new window, let readers know.',
    'Do not nest buttons or other links inside the anchor. Keep the focus outline visible across wrapped lines.',
  ],
  'menu': [
    'Name the trigger. It also names the popup unless you supply a separate name in `slotProps.paper`. For custom item labels, provide `textValue` for keyboard search.',
    'Use checkbox or radio items for settings. Keep fields and other interactive controls outside menu items.',
  ],
  'toolbar': [
    'Name the toolbar through `slotProps.root` and label each icon-only control separately. With `keyboardNavigation={false}`, controls use the ordinary tab order.',
    'For overflow actions, give the visible control and its menu item equivalent labels and behavior.',
  ],
  'card': [
    'Use a heading for the card title when it introduces a section. Set `alt` on CardMedia, including `alt=""` for decorative images.',
    'Place secondary controls beside CardActionArea, not inside it. Give the primary action a name that distinguishes this card from its neighbors.',
  ],
  'dialog': [
    'Use DialogTitle to name the dialog. For a brief description, use DialogContentText. Set `role="dialog"` for a form rather than an alert.',
    'Include a visible close or cancel action. Check where focus lands when the dialog opens and where it returns on dismissal.',
  ],
  'bottom-sheet': [
    'Give the panel a name with `aria-label` or `aria-labelledby` in `slotProps.paper`. Provide a close action that does not require a swipe.',
    'A modal sheet contains focus. A standard sheet leaves the rest of the page available. Keep the focused control visible when content scrolls.',
  ],
  'side-sheet': [
    'Name the panel through `slotProps.paper`. Localize the close control with `closeText`.',
    'Use the modal variant when the task needs focus containment. Use the standard variant when people need to move between the sheet and the page.',
  ],
  'accordion': [
    'Choose a heading level that fits the page through `slotProps.heading.component`. Use a descriptive summary for each panel.',
    '**Enter** and **Space** toggle the focused summary. Keep actions in AccordionActions so they do not compete with the disclosure button.',
  ],
  'collapsible': [
    'Use a labeled button as the trigger. Its text names the panel by default. Custom triggers must forward the supplied props and ref to the same element.',
    'The trigger exposes `aria-expanded` and `aria-controls`. Closed content stays out of the tab order even with `keepMounted`.',
  ],
  'popover': [
    'Give the popup a nonempty `aria-label` or `aria-labelledby` in `slotProps.paper`. Name the trigger separately.',
    'Use `initialFocus` and `finalFocus` if the default focus targets do not fit the task. Set `modal` only when interaction should stay inside the popup.',
  ],
  'surface': [
    'Surface adds no role or tab stop. Use `component="section"` or `component="article"` with a heading when those semantics fit.',
    "Use CardActionArea for a clickable card. Keep `clip` off when a child's focus ring extends outside the container.",
  ],
  'badge': [
    'The badge indicator is decorative. Put the status after the destination in the accessible name, such as **Inbox, 12 unread messages**.',
    'If the visible count is abbreviated, include the full count. The badge does not announce changes as a live region.',
  ],
  'snackbar': [
    'Keep important information available after the message disappears. Use `priority="assertive"` only for urgent announcements.',
    'Give people enough time to act. For a persistent message, provide a way to close it and localize `closeText`.',
  ],
  'tooltip': [
    'Give the trigger its own accessible name. A plain tooltip describes the trigger and must not contain interactive controls.',
    'For actions, use a rich tooltip with a nonempty `headline` or a name in `slotProps.tooltip`. Use Popover for forms.',
  ],
  'progress-indicator': [
    'Name the task with `aria-label` or `aria-labelledby` in `slotProps.root`. If another control already communicates the progress, use `aria-hidden` instead.',
    'Use a numeric value only when progress is measurable. An indeterminate progress bar omits `aria-valuenow`.',
  ],
  'loading-indicator': [
    'Describe the task, such as **Loading flights**, in `slotProps.root`. If the surrounding control already announces loading, set `aria-hidden` on the indicator.',
    'Use `aria-busy` on the region that is waiting for content. Do not rely on motion to convey the loading state.',
  ],
  'skeleton': [
    'The placeholder is hidden from assistive technology and cannot receive focus. Set `aria-busy` on the surrounding region and provide a loading message outside the skeleton.',
    'Clear the busy state when the real content is available.',
  ],
  'typography': [
    'Choose the HTML element with `component` and the visual style with `variant`. Select heading levels by document structure, not font size.',
    'For a form label, use `component="label"` with `slotProps.root.htmlFor` pointing to the input ID.',
  ],
  'avatar': [
    "For a standalone avatar, set `alt` to the person's name. The root keeps that name while the image loads or if it fails.",
    'If adjacent text already identifies the person, leave `alt` empty to avoid a duplicate announcement.',
  ],
  'divider': [
    'A divider exposes a separator role and its orientation. Set `orientation="vertical"` when it separates adjacent columns.',
    'If the line adds no information about the structure, set `decorative` to hide it from assistive technology.',
  ],
  'list': [
    'Give a selectable list an accessible name through `slotProps.root`. Keep form controls out of listbox options.',
    'For independent controls on an action row, use `leadingAction` or `trailingAction`. Each control needs a name separate from the primary action.',
  ],
  'shape': [
    'For a meaningful illustration, name the wrapper through `slotProps.root`. Describe the content rather than the outline. Use `alt=""` for a child image that repeats the wrapper\'s label.',
    'Keep controls outside the mask. Clipping can hide their focus rings and reduce the clickable area.',
  ],
  'timeline': [
    'Keep events in chronological source order, even when the layout alternates sides. Preserve list and list item semantics in custom roots.',
    'Include status in the text instead of relying on dot color. Use links or buttons for interactive content, not connectors.',
  ],
};

export function Accessibility({ slug }: { slug: string }) {
  const { file, body } = splitGuide(slug);
  const source = guidance[slug];
  const related = sections(body).filter(({ title }) => /accessib|keyboard|focus|semantics/i.test(title));
  const route = slug === 'button' ? '/components/button/api/' : `/components/${slug}/`;

  if (!source) {
    throw new Error(`Missing accessibility guidance for ${slug}`);
  }

  return (
    <div className="prose">
      <h2 id="accessibility">Accessibility</h2>
      <MarkdownArticle file={file} source={source.join('\n\n')} />
      <h2 id="resources">Resources</h2>
      <ul>
        {related.map(({ id, title }) => (
          <li key={id}>
            <Link href={`${route}#${id}`}>{title}</Link>
          </li>
        ))}
        {getParts(slug).map((part) => (
          <li key={part.slug}>
            <Link href={`/slots/${part.slug}/`}>{part.name} slots and native attributes</Link>
          </li>
        ))}
        <li>
          <Link href="/guides/motion/">Motion and reduced motion</Link>
        </li>
      </ul>
    </div>
  );
}
