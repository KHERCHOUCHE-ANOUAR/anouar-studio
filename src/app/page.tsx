import { Hero } from "@/components/Hero";
import { ProductWall } from "@/components/ProductWall";
import { ScopeAgent } from "@/components/ScopeAgent";
import { Contact, Credentials, Faq, Process, Services, TrackRecord } from "@/components/Sections";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <ProductWall />
        <ScopeAgent />
        <Services />
        <TrackRecord />
        <Credentials />
        <Process />
        <Faq />
      </main>
      <Contact />
    </>
  );
}
