"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.22, 0.7, 0.3, 1)";

/**
 * Reveals the page's [data-reveal] elements as they are scrolled to. With
 * data-reveal="stagger" the element's children appear one after another.
 * [data-draw] lines inside grow from nothing.
 *
 * Content is only hidden by these paused animations, so without JavaScript, or
 * with reduced motion, everything is simply visible.
 */
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = new Map<Element, Animation[]>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          waiting.get(target)?.forEach((animation) => animation.play());
          observer.unobserve(target);
        }
      },
      // The huge top margin also counts anything already scrolled past.
      { rootMargin: "1000000px 0px -10% 0px" },
    );

    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      const targets = el.dataset.reveal === "stagger" ? [...el.children] : [el];
      const animations = targets.map((target, i) =>
        target.animate(
          [
            { opacity: 0, transform: "translateY(20px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 600, delay: i * 90, easing: EASE, fill: "backwards" },
        ),
      );
      for (const line of el.querySelectorAll("[data-draw]")) {
        animations.push(
          line.animate([{ scale: "0 1" }, { scale: "1 1" }], {
            duration: 700,
            delay: 250,
            easing: EASE,
            fill: "backwards",
          }),
        );
      }
      animations.forEach((animation) => animation.pause());
      waiting.set(el, animations);
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const animations of waiting.values()) {
        animations.forEach((animation) => animation.cancel());
      }
    };
  }, []);

  return null;
}
