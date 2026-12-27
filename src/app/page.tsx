import { CordStage } from "@/components/CordStage";
import { Chapter, Drawing } from "@/components/Scene";
import { ScopeTool } from "@/components/ScopeTool";
import { Contact, Faq, Hero, Process, Services, TrackRecord } from "@/components/Sections";
import { Story } from "@/components/Story";
import { PRODUCTS } from "@/data/products";

export default function Home() {
  return (
    <main id="main">
      <CordStage />
      <Hero />
      <Services />
      <div id="products" role="group" aria-labelledby="products-title">
        <h2 id="products-title" className="sr-only">Five products I designed and built</h2>
        {PRODUCTS.map((p, i) => (
          <Story key={p.slug} product={p} index={i} />
        ))}
      </div>
      <TrackRecord />
      <Process />
      <Chapter id="scope" labelledBy="scope-title" bend={0}>
        <div className="wrap relative z-2 pt-[10vh] pb-[22vh]">
          <Drawing id="scope" className="absolute top-0 right-0 size-px" />
          <ScopeTool />
          <Faq />
        </div>
      </Chapter>
      <Contact />
    </main>
  );
}
