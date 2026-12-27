import type { ReactNode } from "react";
import type { Product } from "@/data/products";
import { InUse } from "./InUse";
import { Chapter, Drawing } from "./Scene";

/** Real output of each product, set as type. Nothing here is a mock-up of a screen. */
const EVIDENCE: Record<Product["slug"], ReactNode> = {
  mawid: (
    <div className="detail space-y-3">
      <p lang="fr" className="ml-[12%] text-right">«&nbsp;Un détartrage lundi matin, c&apos;est possible&nbsp;?&nbsp;»</p>
      <p className="font-medium">Done. Check-up &amp; cleaning, Mon 28 Dec at&nbsp;10:30.</p>
    </div>
  ),
  waraq: (
    <dl className="detail grid w-fit grid-cols-[auto_auto] gap-x-10 tabular-nums">
      <dt>Net</dt><dd className="text-right">2,030.00</dd>
      <dt>VAT</dt><dd className="text-right">406.00</dd>
      <dt className="font-medium">Total</dt><dd className="text-right font-medium">2,436.00 <span aria-hidden>✓</span></dd>
      <dt>IBAN</dt><dd className="text-right">valid <span aria-hidden>✓</span></dd>
    </dl>
  ),
  maarifa: (
    <div className="detail space-y-3">
      <p>How many days of annual leave do I get?</p>
      <p className="font-medium">
        25 days, paid, per calendar year.<span className="soft block text-[0.62em] font-normal">Leave Policy, Annual leave</span>
      </p>
      <p>And if I bring my dog?</p>
      <p className="font-medium">I don&apos;t know from these documents.</p>
    </div>
  ),
  tasdiq: (
    <div className="detail space-y-3">
      <p>3 orders from this number in 24 h: <span className="font-medium tabular-nums">+25</span></p>
      <p>Home delivery, incomplete address: <span className="font-medium tabular-nums">+10</span></p>
      <p lang="ar-Latn" className="pt-2 text-right font-medium">« saha khoya, confirmi »</p>
    </div>
  ),
  raya: (
    <div className="detail space-y-3">
      <p className="line-through decoration-(--thread) decoration-[0.14em]">Results guaranteed or your money back</p>
      <p className="font-medium">Stopped before anyone saw it.</p>
    </div>
  ),
};

export function Story({ product: p, index }: { product: Product; index: number }) {
  const right = index % 2 === 0;
  const inUse = `${p.slug}-in-use` as const;
  return (
    <Chapter id={p.slug} labelledBy={`${p.slug}-title`} bend={index + 1} parts>
      <div data-part={p.slug} className="wrap split story">
        <Drawing id={p.slug} className={right ? "desk:order-2" : ""} />
        <div className="copy">
          <p className="caption">
            {p.name}<span className="soft">, Arabic for {p.meaning}</span>
          </p>
          <h3 id={`${p.slug}-title`} className="title mt-4">{p.headline}</h3>
          <p className="mt-7">{p.problem}</p>
          <p className="mt-4">{p.solution}</p>
          <div className="mt-10">{EVIDENCE[p.slug]}</div>
        </div>
      </div>
      <div data-part={inUse} className={`wrap split story in-use ${right ? "" : "in-use-right"}`}>
        <InUse product={p} index={index} right={!right} />
      </div>
    </Chapter>
  );
}
