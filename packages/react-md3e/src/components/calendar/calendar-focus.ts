/** Reveal a fixed-size calendar target inside authored horizontal scrollers without moving the page. */
export function revealCalendarFocus(root: HTMLElement, target: EventTarget | null) {
  if (!(target instanceof HTMLElement) || !root.contains(target)) {
    return;
  }

  let parent = root.parentElement;

  while (parent && parent !== root.ownerDocument.body && parent !== root.ownerDocument.documentElement) {
    if (/^(auto|scroll)$/.test(getComputedStyle(parent).overflowX) && parent.scrollWidth > parent.clientWidth) {
      const bounds = parent.getBoundingClientRect();
      const item = target.getBoundingClientRect();
      const current = target.closest<HTMLElement>('[data-calendar-current]');
      const viewport = current?.parentElement;
      // Paging moves the whole current frame; scrolling must reveal the date's settled column.
      const displacement =
        current && viewport ? current.getBoundingClientRect().left - viewport.getBoundingClientRect().left : 0;
      const start = bounds.left + parent.clientLeft;
      const end = start + parent.clientWidth;
      const before = Math.min(0, item.left - displacement - start);
      const after = Math.max(0, item.right - displacement - end);
      const distance = before !== 0 ? before : after;

      if (distance !== 0) {
        parent.scrollBy({ left: distance, behavior: 'instant' });
      }
    }

    parent = parent.parentElement;
  }
}
