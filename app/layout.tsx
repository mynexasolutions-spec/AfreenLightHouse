import type { Metadata } from "next";
import { Noto_Sans, Playfair_Display, Source_Serif_4 } from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Logo } from "@/components/logo";
import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

// Logo only.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: "700",
});

export const metadata: Metadata = {
  title: {
    default: "Afreen Light House | Event Lighting & Rentals in Ramnagar",
    template: "%s | Afreen Light House",
  },
  description:
    "Luxury light decoration, 62.5 to 125 kVA generators, mushroom heaters, coolers and mist fans on rent in Ramnagar, Jim Corbett.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${notoSans.variable} ${sourceSerif.variable} ${playfair.variable}`}
    >
      <body>
        <Navbar logo={<Logo />} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
