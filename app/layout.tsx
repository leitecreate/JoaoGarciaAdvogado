import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Abertura } from "@/components/motion/Abertura";
import { site } from "@/lib/site";
import { jsonLdScript, legalServiceJsonLd, ogImage } from "@/lib/seo";
import "./globals.css";

// Local, e não next/font/google: o Google já quebrou build de cliente na Vercel.
const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-text",
  weight: "200 800",
  display: "swap",
});

// Títulos: Source Serif 4 (OFL, licença ao lado). Serifa de documento, sóbria, para o tom institucional.
const sourceSerif = localFont({
  src: "./fonts/source-serif-4-latin.woff2",
  variable: "--font-serif",
  weight: "200 900",
  display: "swap",
});

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}, advogado` },
  description: site.description,
  alternates: { canonical: "/" },
  icons: { icon: "/brand/favicon.svg", apple: "/brand/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.brand,
    url: "/",
    title,
    description: site.description,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: [ogImage.url] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#101728" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.variable} ${sourceSerif.variable}`}
      // o script da abertura põe data-abertura no html antes da hidratação
      suppressHydrationWarning
    >
      <body>
        <Abertura />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(legalServiceJsonLd())} />
        {children}
        {/* Métricas da Vercel só na Vercel: na Cloudflare o script não existe (daria 404). Lá, use o Web Analytics da
            própria Cloudflare, ligado no painel, sem código. */}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
