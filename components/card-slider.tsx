"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const SLIDE_EVERY_MS = 3000;

/** Distance from one card to the next. */
function stepOf(list: HTMLUListElement) {
  const [first, second] = list.children;
  return first && second
    ? second.getBoundingClientRect().left - first.getBoundingClientRect().left
    : 0;
}

function goTo(list: HTMLUListElement | null, target: number) {
  if (!list) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  list.scrollTo({
    left: target * stepOf(list),
    behavior: reduced ? "auto" : "smooth",
  });
}

/** Two cards at a time with auto-slide below 1024px; a plain four-column grid above. */
export function CardSlider({
  itemName,
  children,
}: {
  /** Plural, for the dots' screen-reader labels, e.g. "products". */
  itemName: string;
  children: ReactNode;
}) {
  const list = useRef<HTMLUListElement>(null);
  const direction = useRef(1);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const last = Children.count(children) - 2;

  // Restarts on every index change, so a manual swipe also gets a full pause.
  useEffect(() => {
    if (held) return;
    const timer = setInterval(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (index >= last) direction.current = -1;
      if (index <= 0) direction.current = 1;
      goTo(list.current, index + direction.current);
    }, SLIDE_EVERY_MS);
    return () => clearInterval(timer);
  }, [index, last, held]);

  return (
    <div>
      <ul
        ref={list}
        data-reveal="stagger"
        onScroll={(e) => {
          const width = stepOf(e.currentTarget);
          if (width) setIndex(Math.round(e.currentTarget.scrollLeft / width));
        }}
        onTouchStart={() => setHeld(true)}
        onTouchEnd={() => setHeld(false)}
        onTouchCancel={() => setHeld(false)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
        onBlur={() => setHeld(false)}
        className="-mx-3 -my-4 flex snap-x snap-mandatory scroll-px-3 gap-[clamp(0.75rem,1.6vw,2rem)] overflow-x-auto overflow-y-hidden overscroll-x-contain px-3 py-4 [scrollbar-width:none] lg:m-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:p-0 max-lg:[&>li]:w-[calc((100%-clamp(0.75rem,1.6vw,2rem))/2)] max-lg:[&>li]:shrink-0 [&>li]:snap-start"
      >
        {children}
      </ul>
      <div className="mt-4 flex items-center justify-center lg:hidden">
        {Array.from({ length: last + 1 }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show ${itemName} ${i + 1} and ${i + 2}`}
            aria-current={i === index}
            onClick={() => goTo(list.current, i)}
            className="group grid size-11 cursor-pointer place-items-center"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-maroon/30 transition-all group-aria-[current=true]:w-7 group-aria-[current=true]:bg-maroon" />
          </button>
        ))}
      </div>
    </div>
  );
}
