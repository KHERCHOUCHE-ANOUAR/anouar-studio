import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { CREDENTIALS, SERVICES } from "@/data/content";
import { scene } from "@/data/scenes";
import { SITE } from "@/data/site";
import "./globals.css";

const sans = Host_Grotesk({ variable: "--font-host", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  applicationName: SITE.shortName,
  authors: [{ name: SITE.owner, url: SITE.links.github }],
  keywords: ["Senior AI architect", "machine learning architect", "document intelligence", "RAG", "computer vision", "MLOps", "Azure", "cloud infrastructure", "virtual networks", "Terraform", "Kubernetes", "full-stack AI products", "freelance"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: SITE.shortName, title: SITE.title, description: SITE.description },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: scene("top").ground };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.owner,
  jobTitle: SITE.role,
  hasCredential: [CREDENTIALS.degree, ...CREDENTIALS.certifications].map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
  knowsAbout: SERVICES.map((s) => s.what),
  url: SITE.url,
  sameAs: [SITE.links.github, SITE.links.linkedin],
  knowsLanguage: ["fr", "en", "ar"],
  email: SITE.contact.mailto,
  telephone: SITE.contact.phone,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} antialiased`}>
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#101114] focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}
