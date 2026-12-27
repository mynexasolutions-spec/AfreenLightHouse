import Image from "next/image";
import { siteImage } from "@/lib/images";
import { Icon } from "./icons";

export function Logo() {
  const src = siteImage("logo");
  const height = "h-[clamp(52px,4.9vw,84px)]";
  return (
    <span className="flex items-center gap-[clamp(0.6rem,0.9vw,1rem)]">
      {src ? (
        <Image
          src={src}
          alt=""
          width={102}
          height={120}
          loading="eager"
          className={`${height} w-auto`}
        />
      ) : (
        <Icon name="chandelier" className={`${height} w-auto text-gold-deep`} />
      )}
      <span className="font-serif text-[clamp(1.375rem,0.55rem+1.45vw,2.25rem)] leading-[1.05] font-bold whitespace-nowrap text-maroon">
        Afreen
        <br />
        Light House
      </span>
    </span>
  );
}
