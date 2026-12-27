/** Text logo: "Afreen" with a gold spark over the A, and "Light House" below. */
export function Logo() {
  const line = "h-px min-w-[0.6em] flex-1 bg-gold";
  return (
    <span className="inline-flex flex-col items-center text-[clamp(2.5rem,3.1vw,3.75rem)] leading-none text-maroon">
      <span className="relative pt-[0.14em] font-logo leading-[1.05] font-bold">
        Afreen
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="absolute top-0 left-[0.21em] w-[0.34em] fill-gold"
        >
          <path d="M12 0C12.8 7.5 16.5 11.2 24 12 16.5 12.8 12.8 16.5 12 24 11.2 16.5 7.5 12.8 0 12 7.5 11.2 11.2 7.5 12 0Z" />
        </svg>
      </span>
      <span className="flex w-full items-center gap-[0.5em] text-[0.29em] leading-tight font-semibold tracking-[0.2em] whitespace-nowrap uppercase">
        <span className={line} />
        <span className="-mr-[0.2em]">Light House</span>
        <span className={line} />
      </span>
    </span>
  );
}
