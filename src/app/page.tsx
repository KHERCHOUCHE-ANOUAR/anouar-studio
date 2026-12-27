import { Hero } from "@/components/Hero";
import { ProductWall } from "@/components/ProductWall";
import { ScopeAgent } from "@/components/ScopeAgent";
import { Contact, Credentials, Faq, Process, Services, TrackRecord } from "@/components/Sections";
import { SiteHeader } from "@/components/SiteHeader";
import { Story } from "@/components/Story";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Story />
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
