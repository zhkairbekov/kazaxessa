import type { Metadata, Viewport } from "next";
import { Caveat, Onest, Unbounded } from "next/font/google";
import { Providers } from "@/components/Providers";
import { siteConfig } from "@/config/site";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["cyrillic", "latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["cyrillic", "latin"],
  weight: ["500", "600"],
  display: "swap",
});

function resolveSiteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    process.env.DEPLOY_PRIME_URL ||
    "https://kazaxessa.kz";
  try {
    return new URL(raw.startsWith("http") ? raw : `https://${raw}`);
  } catch {
    return new URL("https://kazaxessa.kz");
  }
}

const siteUrlObj = resolveSiteUrl();
const siteUrl = siteUrlObj.origin;

export const metadata: Metadata = {
  metadataBase: siteUrlObj,
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: "/",
    siteName: siteConfig.brand.nickname,
    locale: siteConfig.seo.locale,
    type: "website",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 800,
        height: 600,
        alt: siteConfig.hero.mainPhoto.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0c10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.brand.realName,
    alternateName: siteConfig.brand.nickname,
    description: siteConfig.seo.description,
    url: siteUrl,
    sameAs: [
      siteConfig.links.twitch,
      siteConfig.links.instagram,
      siteConfig.links.youtube,
      siteConfig.links.telegram,
    ],
  };

  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${onest.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-night)] text-[var(--fg-chalk)] antialiased selection:bg-[var(--accent-iris)] selection:text-[#130f1a]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
