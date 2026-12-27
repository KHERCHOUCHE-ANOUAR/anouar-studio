import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { SITE } from "@/data/site";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Anouar Kherchouche — I build AI agents that do real work",
    template: "%s · Anouar Kherchouche",
  },
  description: SITE.description,
  applicationName: SITE.shortName,
  authors: [{ name: SITE.owner, url: SITE.links.github }],
  keywords: ["AI engineer", "AI architect", "agentic AI", "AI agents", "RAG", "document intelligence", "LLMOps", "MLOps", "Azure", "freelance", "Upwork"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.shortName,
    title: "I build AI agents that do real work — Dr. Anouar Kherchouche",
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: "I build AI agents that do real work", description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#fff8ee" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anouar Kherchouche",
  honorificPrefix: "Dr.",
  jobTitle: "AI engineer & architect",
  url: SITE.url,
  sameAs: [SITE.links.github, SITE.links.linkedin],
  knowsLanguage: ["fr", "en", "ar"],
  alumniOf: "Université de Poitiers",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}
