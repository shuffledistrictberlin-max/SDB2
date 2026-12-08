import type { Metadata } from "next";
import { Archivo_Black, Outfit } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const display = Archivo_Black({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shuffledistrictberlin.com"),
  title: {
    default: "Shuffle District Berlin · Shuffle Dance Kurse in Berlin",
    template: "%s · Shuffle District Berlin",
  },
  description: site.claim,
  openGraph: {
    title: "Shuffle District Berlin",
    description: site.claim,
    locale: "de_DE",
    type: "website",
    images: ["/images/hero-stage.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Zum Inhalt springen
        </a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
