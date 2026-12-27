export const NAV_ACTIVATION_OFFSET = 160;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Returns the active nav entry and progress in the nav's own index scale.
// Progress interpolates between the real scroll positions where each section
// becomes active, so uneven section heights cannot make the minor ticks race
// ahead of the active marker.
export function computeNavScrollState(sections, scrollY, viewportHeight, scrollHeight) {
  const count = sections.length;
  if (count === 0) return { active: "", progress: 0 };

  const maxScroll = Math.max(0, scrollHeight - viewportHeight);
  if (maxScroll <= 0) {
    return { active: sections[count - 1].id, progress: 0 };
  }

  const scroll = clamp(scrollY, 0, maxScroll);
  const atEnd = scroll >= maxScroll - 4;
  const starts = sections.map(({ top }) =>
    clamp(top - NAV_ACTIVATION_OFFSET, 0, maxScroll)
  );

  let activeIndex = -1;
  let index = 0;

  if (atEnd) {
    activeIndex = count - 1;
    index = count - 1;
  } else {
    for (let i = 0; i < count; i += 1) {
      if (scroll < starts[i]) break;
      activeIndex = i;
    }

    if (activeIndex >= 0 && activeIndex < count - 1) {
      const start = starts[activeIndex];
      const end = starts[activeIndex + 1];
      const span = end - start;
      index = activeIndex + (span > 0 ? clamp((scroll - start) / span, 0, 1) : 1);
    } else if (activeIndex === count - 1) {
      index = count - 1;
    }
  }

  return {
    active: activeIndex >= 0 ? sections[activeIndex].id : "",
    progress: count > 1 ? index / (count - 1) : 0
  };
}
