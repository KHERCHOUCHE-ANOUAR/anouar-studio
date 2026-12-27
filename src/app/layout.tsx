import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import { SITE } from "@/data/site";
import "./globals.css";

const serif = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], axes: ["opsz"] });
const sans = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Anouar Kherchouche — AI agents that finish the job",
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
    title: "AI agents that finish the job — Dr. Anouar Kherchouche",
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: "AI agents that finish the job", description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#f6d9c6" };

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
    <html lang="en" className={`${serif.variable} ${sans.variable} h-full antialiased`}>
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
