export function SectionHeading({
  label,
  title,
  light = false,
}: {
  label: string;
  title: string;
  light?: boolean;
}) {
  const rule = "h-0.5 w-10 bg-gold sm:w-14";
  return (
    <div data-reveal className="mb-[clamp(1.5rem,2.5vw,3rem)] text-center">
      <div
        className={`mb-1 flex items-center justify-center gap-4 text-sm font-semibold tracking-[0.15em] uppercase ${light ? "text-gold-light" : "text-maroon"}`}
      >
        <span data-draw className={`${rule} origin-right`} />
        {label}
        <span data-draw className={`${rule} origin-left`} />
      </div>
      <h2 className={`text-h2 ${light ? "text-ivory" : "text-maroon"}`}>
        {title}
      </h2>
    </div>
  );
}
