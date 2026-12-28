import { CordStage } from "@/components/CordStage";
import { ProductStage } from "@/components/ProductStage";
import { Chapter, Drawing } from "@/components/Scene";
import { ScopeTool } from "@/components/ScopeTool";
import { ClientWork, Contact, Faq, Hero, Process, Services } from "@/components/Sections";

export default function Home() {
  return (
    <main id="main">
      <CordStage />
      <Hero />
      <ProductStage />
      <Services />
      <ClientWork />
      <Process />
      <Chapter id="scope" labelledBy="scope-title" bend={0}>
        <div className="wrap relative z-2 pt-[6vh] pb-[calc(7vw+7vh)]">
          <Drawing spot="scope" className="absolute top-0 right-0 size-px" />
          <ScopeTool aside={<Faq />} />
        </div>
      </Chapter>
      <Contact />
    </main>
  );
}
