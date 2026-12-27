import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { Icon } from "./icons";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer>
      <div className="container-main flex flex-col items-center justify-between gap-x-8 gap-y-4 py-8 lg:flex-row">
        <Link href="/" aria-label="Afreen Light House, home">
          <Logo />
        </Link>
        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-[clamp(1.25rem,2.2vw,3rem)] font-medium"
        >
          {navLinks.map(({ label, href }) => (
            <Link key={href} href={href} className="py-2 hover:text-maroon">
              {label}
            </Link>
          ))}
        </nav>
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Afreen Light House on Instagram"
          className="grid size-12 place-items-center rounded-full bg-maroon text-ivory hover:bg-[#7a1a2b]"
        >
          <Icon name="instagram" className="size-6" strokeWidth={3.5} />
        </a>
      </div>
      <div className="bg-maroon px-4 py-4 text-center text-sm text-ivory">
        © 2026 Afreen Light House. All Rights Reserved.
      </div>
    </footer>
  );
}
