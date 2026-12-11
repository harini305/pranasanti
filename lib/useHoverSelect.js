'use client';
import { useEffect, useRef } from 'react';

// Select an item when the cursor rests on it (mouse/trackpad only; touch keeps tap).
// A short delay stops a quick sweep across a list from flicking through every photo.
export function useHoverSelect(select, delay = 90) {
  const fn = useRef(select);
  const timer = useRef(0);
  fn.current = select;
  useEffect(() => () => clearTimeout(timer.current), []);

  return (arg) => ({
    onMouseEnter: () => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => fn.current(arg), delay);
    },
    onMouseLeave: () => clearTimeout(timer.current),
  });
}
