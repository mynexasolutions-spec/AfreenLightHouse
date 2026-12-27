"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ServicesAccordion, ServicesDropdown } from "@/components/services-dropdown";
import { navLinks } from "@/lib/site";

export function Navbar({ logo }: { logo: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="site-header sticky z-50 bg-ivory shadow-[0_1px_0_rgba(90,15,28,0.12)]"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="navbar-main">
        <Link
          href="/"
          aria-label="Afreen Light House, home"
          onClick={close}
          className="justify-self-start"
        >
          {logo}
        </Link>

        <nav
          aria-label="Main"
          className="mx-auto hidden w-full max-w-[52em] items-center justify-evenly text-[max(clamp(0.95rem,0.9rem+0.2vw,1.1875rem),min(0.5rem+0.6vw,1.375rem))] font-medium whitespace-nowrap lg:flex"
        >
          {navLinks.map(({ label, href }) =>
            label === "Services" ? (
              <ServicesDropdown key={href} label={label} />
            ) : (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="border-b-2 border-transparent py-2 hover:text-maroon aria-[current=page]:border-maroon aria-[current=page]:text-maroon"
              >
                {label}
              </Link>
            ),
          )}
        </nav>

        <Link href="/#contact" className="btn btn-maroon px-[1.1em] justify-self-end max-lg:hidden">
          Enquire Now
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="flex size-11 cursor-pointer items-center justify-center justify-self-end text-maroon lg:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg
            viewBox="0 0 24 24"
            className="size-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--nav-height))] overflow-y-auto border-t border-maroon/10 bg-ivory pb-5 shadow-lg lg:hidden"
      >
        <div className="flex flex-col px-[clamp(1rem,2.2vw,3.5rem)]">
          {navLinks.map(({ label, href }) =>
            label === "Services" ? (
              <ServicesAccordion key={href} label={label} onNavigate={close} />
            ) : (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={pathname === href ? "page" : undefined}
                className="border-b border-maroon/10 py-3 font-medium aria-[current=page]:text-maroon"
              >
                {label}
              </Link>
            ),
          )}
          <Link
            href="/#contact"
            onClick={close}
            className="btn btn-maroon mt-5"
          >
            Enquire Now
          </Link>
        </div>
      </nav>
    </header>
  );
}
