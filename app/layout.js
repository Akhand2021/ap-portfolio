import Image from "next/image";
import { Hubot_Sans, Mona_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "./components/Analytics";
import Header from "./components/Header";
import { Footer } from "./components/Footer";
import { Motion } from "./components/Motion";
import { QuickContact } from "./components/QuickContact";
import logo from "./icon.svg";
import { services } from "./content/services";
import { siteDescription, siteName, siteTitle, siteUrl } from "./site";

const heading = Hubot_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  axes: ["wdth"],
});

const body = Mona_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    // Proves to Google Search Console who owns the site. Removing it ends the access.
    google: "pWrqqNyH3veL3Pj5r4nBSFhpYw6zDLzsQCr593FcRCg",
  },
};

export const viewport = {
  themeColor: "#f2a71b",
};

const searchItems = [
  { label: "Home", path: "/" },
  { label: "Work", path: "/#work" },
  { label: "Services", path: "/#services" },
  { label: "About", path: "/#about" },
  { label: "Contact", path: "/#contact" },
  { label: "Blog", path: "/blog" },
  ...services.map(({ name, slug }) => ({ label: name, path: `/services/${slug}` })),
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <div className="intro" aria-hidden="true">
          <Image src={logo} alt="" width={160} height={160} unoptimized priority />
        </div>
        <Header searchItems={searchItems} />
        <main id="main">{children}</main>
        <Footer />
        <QuickContact />
        <Motion />
        <Analytics />
      </body>
    </html>
  );
}
