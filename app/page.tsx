import Image from "next/image";
import Link from "next/link";
import { CardSlider } from "@/components/card-slider";
import { EnquiryForm } from "@/components/enquiry-form";
import { FairyLights } from "@/components/fairy-lights";
import { Hero } from "@/components/hero";
import { Icon, type IconName } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { galleryPhotos, siteImage } from "@/lib/images";
import { services, site, whatsappUrl } from "@/lib/site";

type Item = { icon: IconName; label: string };

const highlights: Item[] = [
  { icon: "chandelier", label: "Light Decoration" },
  { icon: "generator", label: "Generators 62.5–125 kVA" },
  { icon: "heater", label: "Heaters & Coolers" },
  { icon: "pin", label: "Ramnagar, Jim Corbett" },
];

const aboutPoints: Item[] = [
  { icon: "bulb", label: "Premium Lighting" },
  { icon: "equipment", label: "Rental Equipment" },
  { icon: "tent", label: "Event Decoration" },
];

const reasons: Item[] = [
  { icon: "bulb", label: "Premium Lights" },
  { icon: "heater", label: "Gas & Electric Heaters" },
  { icon: "generator", label: "Generator Power Backup" },
  { icon: "fan", label: "Cooling Solutions" },
  { icon: "equipment", label: "Decoration Equipment" },
  { icon: "layers", label: "Everything in One Place" },
];

// Fills two rows of four on large screens: the wide photo takes two columns.
const homePhotos = [
  {
    name: "chandelier-stage",
    alt: "Large crystal chandelier in a draped hall with a stage",
    position: "object-[center_15%]",
  },
  {
    name: "red-canopy-dinner",
    alt: "Red draped canopy with chandeliers over a dinner event",
    position: "object-[75%_center]",
    wide: true,
  },
  {
    name: "fairy-light-dance",
    alt: "Dance floor under a canopy of fairy lights",
    position: "object-center",
  },
  {
    name: "fairy-light-lawn",
    alt: "Lawn dining under hundreds of fairy lights",
    position: "object-center",
  },
  {
    name: "chandelier-hall",
    alt: "Banquet hall with chandeliers and draped ceiling",
    position: "object-[center_50%]",
  },
  {
    name: "crystal-chandeliers",
    alt: "Group of crystal chandeliers hanging from a dark ceiling",
    position: "object-[25%_center]",
  },
  {
    name: "lawn-marquee",
    alt: "Lawn marquee with cream drapes and chandeliers at dusk",
    position: "object-bottom",
  },
];

function IconItem({ icon, label, light }: Item & { light?: boolean }) {
  return (
    <li className="flex flex-col items-center gap-2 px-2 text-center leading-snug font-semibold">
      <Icon
        name={icon}
        strokeWidth={1.7}
        className={`size-[clamp(2.75rem,4vw,6.5rem)] ${light ? "text-gold-light" : "text-gold-deep"}`}
      />
      <span className="max-w-[13ch] text-balance">{label}</span>
    </li>
  );
}

export default function Home() {
  const photos = galleryPhotos();
  const [gate, arches, , stage] = photos;
  const mistFan = photos.find(({ alt }) => alt.startsWith("Mist fan"));
  const chandelier = siteImage("contact-chandelier");

  const products: {
    id: string;
    title: string;
    detail?: string;
    icon: IconName;
    alt: string;
    src?: string | null;
  }[] = [
    {
      id: "product-lights",
      title: "Premium Luxury Light Decoration",
      icon: "chandelier",
      alt: "Luxury chandelier and fairy light decoration",
      src: siteImage("product-lights") ?? stage?.src,
    },
    {
      id: "product-generator",
      title: "Rental Generator",
      detail: "62.5 kVA to 125 kVA",
      icon: "generator",
      alt: "Silent diesel generator",
      src: siteImage("product-generator"),
    },
    {
      id: "product-heater",
      title: "Mushroom Heater",
      detail: "Gas & Electric",
      icon: "heater",
      alt: "Mushroom patio heaters at an evening event",
      src: siteImage("product-heater"),
    },
    {
      id: "product-cooler",
      title: "Cooler & Mist Fan",
      detail: "For outdoor events",
      icon: "cooler",
      alt: "Mist fan and cooler at an outdoor event",
      src: siteImage("product-cooler") ?? mistFan?.src,
    },
  ];

  return (
    <main>
      <Reveal />
      <Hero fallback={gate?.src ?? ""} />

      <div className="container-main">
        <EnquiryForm />
        <ul data-reveal="stagger" className="grid grid-cols-2 gap-y-8 py-[clamp(2rem,3.5vw,4rem)] lg:grid-cols-4 lg:divide-x lg:divide-ink/25">
          {highlights.map((item) => (
            <IconItem key={item.label} {...item} />
          ))}
        </ul>
      </div>

      <section id="about" className="section about">
        <div className="container-main grid items-center gap-[clamp(2rem,4vw,5rem)] lg:grid-cols-2">
          <div data-reveal className="relative isolate p-3 sm:p-5">
            <div className="absolute top-0 left-0 -z-10 h-2/5 w-2/5 rounded-3xl bg-maroon" />
            <div className="absolute inset-y-0 right-0 left-2 -z-20 -skew-y-1 rounded-3xl bg-gold" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-ivory">
              <Image
                src={siteImage("about-marquee") ?? arches?.src ?? ""}
                alt="Lawn marquee with cream drapes, chandeliers and white sofas at dusk"
                fill
                sizes="(max-width: 1023px) 92vw, 46vw"
                className="object-cover object-[center_72%]"
              />
            </div>
          </div>
          <div data-reveal className="max-lg:text-center">
            <div className="mb-1 flex items-center gap-4 text-sm font-semibold tracking-[0.15em] text-maroon uppercase max-lg:justify-center">
              <span data-draw className="h-0.5 w-10 origin-right bg-gold sm:w-14 lg:hidden" />
              About Us <span data-draw className="origin-left h-0.5 w-10 bg-gold sm:w-14 lg:w-16" />
            </div>
            <h2 className="text-h2 text-maroon">About Afreen Light House</h2>
            <p className="mt-3 text-muted max-lg:mx-auto">
              We provide premium light decoration and event equipment on rent
              for weddings, parties and functions in Ramnagar and Jim Corbett.
            </p>
            <ul className="my-[clamp(1.5rem,2.4vw,3.75rem)] grid grid-cols-3 divide-x divide-ink/25">
              {aboutPoints.map((item) => (
                <IconItem key={item.label} {...item} />
              ))}
            </ul>
            <a href="#services" className="btn btn-maroon">
              Know More
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="panel section relative pt-[calc(clamp(2.5rem,4.5vw,7.5rem)+1.75rem)]">
        <FairyLights />
        <div className="container-main">
          <SectionHeading label="Our Services" title="Complete Event Solutions" light />
          <ul data-reveal="stagger" className="flex flex-wrap justify-center gap-y-8 lg:divide-x lg:divide-gold/70 [&>li]:w-1/2 sm:[&>li]:w-1/3 lg:[&>li]:w-1/5">
            {services.map(({ icon, label }) => (
              <IconItem key={label} icon={icon} label={label} light />
            ))}
          </ul>
        </div>
      </section>

      <section id="products" className="section">
        <div className="container-main">
          <SectionHeading label="Our Products" title="Our Rental Products" />
          <CardSlider itemName="products">
            {products.map(({ id, title, detail, icon, alt, src }) => (
              <li
                key={id}
                id={id}
                className="lift flex flex-col overflow-hidden rounded-2xl bg-white text-center shadow-[0_4px_20px_rgba(67,10,20,0.1)]"
              >
                <div className="relative flex aspect-square overflow-hidden items-center justify-center bg-linear-to-br from-maroon-dark to-[#7a1a2b]">
                  {src ? (
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="(max-width: 1023px) 46vw, 23vw"
                      className="object-cover object-[center_30%]"
                    />
                  ) : (
                    <Icon
                      name={icon}
                      strokeWidth={1.2}
                      className="size-1/2 text-gold-light"
                    />
                  )}
                </div>
                <div className="flex grow flex-col items-center p-[clamp(1.25rem,1.5vw,2.25rem)] max-sm:px-1.5 max-sm:py-3">
                  <h3 className="text-h3 max-sm:text-[1rem] max-sm:leading-tight">{title}</h3>
                  {detail && <p className="text-muted max-sm:text-[0.875rem] max-sm:leading-normal">{detail}</p>}
                  <div className="mt-auto pt-4 max-sm:pt-2">
                    <a
                      href={whatsappUrl(
                        `Hello Afreen Light House, I would like to enquire about: ${title}`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire now about ${title} on WhatsApp`}
                      className="btn btn-maroon whitespace-nowrap max-sm:px-[0.8em]"
                    >
                      Enquire Now
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </CardSlider>
        </div>
      </section>

      <section id="gallery" className="section pt-0">
        <div className="container-main">
          <SectionHeading label="Gallery" title="Lighting Up Every Occasion" />
          <CardSlider itemName="photos">
            {homePhotos.map(({ name, alt, position, wide }) => (
              <li key={name} className={wide ? "lg:col-span-2" : undefined}>
                <Link
                  href="/gallery"
                  className={`lift relative block aspect-[5/6] overflow-hidden rounded-2xl ${wide ? "lg:aspect-auto lg:h-full" : ""}`}
                >
                  <Image
                    src={`/images/home-${name}.webp`}
                    alt={alt}
                    fill
                    // The wide photo is cropped at the sides on small screens, so
                    // it needs more pixels than its card is wide.
                    sizes={
                      wide
                        ? "(max-width: 1023px) 120vw, 56vw"
                        : "(max-width: 1023px) 46vw, 23vw"
                    }
                    className={`object-cover ${position}`}
                  />
                </Link>
              </li>
            ))}
          </CardSlider>
          <div className="mt-8 text-center">
            <Link href="/gallery" className="btn btn-outline">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      <section id="why-us" className="section pt-0">
        <div className="container-main grid items-center gap-10 lg:grid-cols-[2fr_3fr]">
          <div className="why-panel py-[clamp(2.5rem,4vw,5rem)] max-lg:px-4 max-lg:text-center lg:mr-4 lg:pr-16">
            <div data-reveal>
              <div data-draw className="mb-4 h-0.5 w-16 bg-gold max-lg:mx-auto" />
              <h2 className="text-h2 text-ivory">
                Why Choose Afreen Light House
              </h2>
            </div>
          </div>
          <ul data-reveal="stagger" className="grid grid-cols-2 gap-y-[clamp(2rem,3vw,4.5rem)] sm:grid-cols-3">
            {reasons.map((item) => (
              <IconItem key={item.label} {...item} />
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="panel">
        <div className="container-main grid items-center gap-x-[clamp(2rem,4vw,5rem)] md:grid-cols-[2fr_3fr]">
          <div data-reveal className="chandelier-glow flex justify-center pt-8 md:py-8">
            {chandelier ? (
              <Image
                src={chandelier}
                alt=""
                width={800}
                height={800}
                sizes="(max-width: 767px) 60vw, 30vw"
                className="h-auto w-3/5 md:w-4/5"
              />
            ) : (
              <Icon
                name="chandelier"
                strokeWidth={0.9}
                className="w-2/5 text-gold-light md:w-3/5"
              />
            )}
          </div>
          <div data-reveal className="section border-gold max-md:text-center md:border-l-2 md:pl-[clamp(2rem,4vw,5rem)]">
            <h2 className="text-h2">Let’s Light Up Your Event</h2>
            <a
              href={whatsappUrl(
                "Hello Afreen Light House, I would like to enquire about my event.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold my-5"
            >
              Enquire on WhatsApp
            </a>
            <ul className="w-fit space-y-1 text-left max-md:mx-auto">
              <li className="flex items-center gap-4">
                <Icon name="phone" className="size-[1.35em] text-gold-light" strokeWidth={3} />
                <span>
                  {site.phones.map((phone, i) => (
                    <span key={phone} className="whitespace-nowrap">
                      {i > 0 && " / "}
                      <a
                        href={`tel:+91${phone}`}
                        className="inline-block py-2 hover:underline"
                      >
                        {phone}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Icon name="mail" className="size-[1.35em] text-gold-light" strokeWidth={3} />
                <a
                  href={`mailto:${site.email}`}
                  className="py-2 [overflow-wrap:anywhere] hover:underline"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Icon name="instagram" className="size-[1.35em] text-gold-light" strokeWidth={3} />
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram: ${site.instagram.handle}`}
                  className="py-2 hover:underline"
                >
                  {site.instagram.handle}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Icon name="pin" className="size-[1.35em] text-gold-light" strokeWidth={3} />
                <address className="py-2 not-italic">{site.address}</address>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
