"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/site";

const items = [{ label: "All Services", href: "/#services" }, ...services];

/** Requested by the owner for this menu only; other buttons and links stay text-only. */
function DropdownIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 12 8"
      className={`w-[0.7em] shrink-0 transition-transform ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 1.5l5 5 5-5" />
    </svg>
  );
}

/** Desktop menu: opens on hover, click, tap or keyboard. */
export function ServicesDropdown({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={(e) => {
          // Hover has already opened it for a mouse, so a click must not close it.
          const { pointerType } = e.nativeEvent as PointerEvent;
          setOpen(pointerType === "mouse" || !open);
        }}
        className="flex cursor-pointer items-center gap-[0.35em] border-b-2 border-transparent py-2 hover:text-maroon aria-expanded:border-gold aria-expanded:text-maroon"
      >
        {label}
        <DropdownIcon className={open ? "rotate-180" : ""} />
      </button>
      <div
        id="services-menu"
        hidden={!open}
        className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
      >
        <ul className="max-h-[calc(100dvh-var(--nav-height)-1rem)] min-w-[15em] overflow-y-auto rounded-2xl border border-gold/50 bg-white p-2 shadow-[0_14px_35px_rgba(67,10,20,0.2)]">
          {items.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-4 py-2 hover:bg-[#fbeed3] hover:text-maroon focus-visible:bg-[#fbeed3]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Same links as an expandable row in the mobile menu. */
export function ServicesAccordion({
  label,
  onNavigate,
}: {
  label: string;
  onNavigate: () => void;
}) {
  return (
    <details className="group border-b border-maroon/10">
      <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-medium group-open:text-maroon [&::-webkit-details-marker]:hidden">
        {label}
        <DropdownIcon className="mr-2 text-maroon group-open:rotate-180" />
      </summary>
      <ul className="mb-3 border-l-2 border-gold">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              onClick={onNavigate}
              className="flex min-h-11 items-center px-4 py-2"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
