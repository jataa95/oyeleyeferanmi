import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});
const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

const title = `${site.name}: Painter. ${site.tagline} ${site.themes}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  keywords: ["Oyeleye Feranmi", "Oluwaferanmi Oyeleye", "Nigerian artist", "contemporary African art", "acrylic portrait", "African figurative painting", "buy African art"],
  authors: [{ name: site.fullName }],
  openGraph: {
    title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: works[2].image.src, width: works[2].image.width, height: works[2].image.height, alt: "Bond by Oyeleye Feranmi" }],
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f2ece1" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: "Painter",
  url: site.url,
  email: site.email,
  nationality: "Nigerian",
  sameAs: [site.instagram],
  knowsAbout: ["Painting", "Acrylic on canvas", "Portraiture"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
