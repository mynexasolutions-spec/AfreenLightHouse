import { getImageProps } from "next/image";
import { siteImage } from "@/lib/images";
import { site } from "@/lib/site";
import { Icon } from "./icons";

const alt = "Outdoor wedding entrance decorated with lights, drapes and flowers";

export function Hero({ fallback }: { fallback: string }) {
  const wide = siteImage("hero-desktop");
  const tall = siteImage("hero-mobile") ?? fallback;

  const desktop = getImageProps({
    alt,
    src: wide ?? fallback,
    width: 1920,
    height: 1080,
    sizes: wide ? "100vw" : "62vw",
  }).props;
  const { srcSet, ...mobile } = getImageProps({
    alt,
    src: tall,
    width: 1080,
    height: 1920,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  }).props;

  return (
    // Phones: the text, then a clear 4:5 photo below it. From 640px up: 16:9 with
    // the text beside the photo, growing if the text needs more room.
    <section className="relative isolate flex flex-col overflow-clip sm:aspect-video sm:justify-center lg:justify-start">
      <picture className="hero-photo relative block aspect-[4/5] w-full max-sm:order-last sm:absolute sm:inset-0 sm:-z-20 sm:aspect-auto">
        <source
          media="(min-width: 640px)"
          srcSet={desktop.srcSet}
          sizes={desktop.sizes}
        />
        <source srcSet={srcSet} sizes={mobile.sizes} />
        <img
          {...mobile}
          alt={alt}
          className={`absolute inset-0 size-full object-cover object-[center_10%] sm:object-[center_20%] sm:[clip-path:polygon(70%_0,100%_0,100%_100%,37.5%_100%,45.5%_76.5%,50%_48%,56%_19%,61.5%_8%)] ${wide ? "" : "sm:left-auto sm:w-[62%] sm:[clip-path:none]"}`}
        />
      </picture>

      <svg
        viewBox="0 0 1000 562"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 hidden h-[calc(100%+2px)] w-full sm:block"
      >
        <path
          className="fill-maroon"
          d="M740 0C590 40 545 150 520 270 500 380 470 480 415 562H343C416 490 466 390 488 270 511 160 551 50 676 0Z"
        />
        <path
          className="fill-gold"
          d="M685 0C560 50 520 160 497 270 475 390 425 490 352 562H325C401 490 453 390 475 270 498 160 537 50 659 0Z"
        />
        <path
          className="fill-ivory"
          d="M0 0H668C546 50 507 160 484 270 462 390 410 490 334 562H0Z"
        />
      </svg>

      <div className="hero-content container-main pt-5 pb-6 text-center sm:py-14 sm:pb-24 sm:text-left">
        <div className="sm:w-[44%]">
          <p className="mb-3 inline-block rounded-full bg-gold-light px-4 py-1 text-sm font-semibold text-maroon">
            Lighting, Decoration &amp; Event Rentals
          </p>
          <h1 className="text-h1 leading-[1.05] text-maroon">
            Afreen
            <br />
            Light House
          </h1>
          <p className="mt-2 font-serif text-lg leading-snug font-semibold">
            Premium Lights for Every Celebration
          </p>
          <div className="my-[clamp(1rem,1.3vw,2rem)] h-0.5 w-20 bg-gold max-sm:mx-auto" />
          <p className="max-w-[38ch] leading-relaxed max-sm:mx-auto">
            Luxury light decoration, generators, heaters, coolers and mist fans
            on rent in Ramnagar, Jim Corbett.
          </p>
          <div className="mt-[clamp(1.25rem,1.6vw,2.5rem)] flex flex-wrap gap-3 max-sm:justify-center">
            <a
              href="#products"
              className="btn btn-maroon max-sm:px-[1.2em]"
            >
              Explore Products
            </a>
            <a href={`tel:+91${site.phones[0]}`} className="btn btn-outline max-sm:px-[1.2em]">
              <Icon name="phone" className="size-5 text-gold-deep" strokeWidth={4} />
              Call Now
            </a>
          </div>
        </div>

        {/* Fills the space beside the curve, which narrows towards the bottom. */}
        <div className="mt-[clamp(1.25rem,2.4vw,4rem)] hidden max-w-[29vw] border-t-2 border-gold/50 pt-[clamp(0.75rem,1.4vw,2rem)] min-[77.5rem]:block">
          <p className="font-serif text-lg leading-snug font-semibold text-maroon">
            Planning a wedding, party or function?
          </p>
          <p className="mt-1 leading-relaxed text-muted">
            Share your event date and location below to get a quote on
            WhatsApp, or call us.
          </p>
          <p className="mt-1 font-semibold">
            {site.phones.map((phone, i) => (
              <span key={phone} className="whitespace-nowrap">
                {i > 0 && " / "}
                <a href={`tel:+91${phone}`} className="hover:text-maroon">
                  {phone}
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
