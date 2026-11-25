/* Portfolio pieces per division (4 each), used by SplitServices collages . Illustrative mockups, not client projects. */
import brand1 from "@/assets/proof/proof_brand1.webp.asset.json";
import brand2 from "@/assets/proof/proof_brand2.webp.asset.json";
import brand3 from "@/assets/proof/proof_brand3.webp.asset.json";
import brand4 from "@/assets/proof/proof_brand4.webp.asset.json";
import growth1 from "@/assets/proof/proof_growth1.webp.asset.json";
import growth2 from "@/assets/proof/proof_growth2.webp.asset.json";
import growth3 from "@/assets/proof/proof_growth3.webp.asset.json";
import growth4 from "@/assets/proof/proof_growth4.webp.asset.json";
import intel1 from "@/assets/proof/proof_intel1.webp.asset.json";
import intel2 from "@/assets/proof/proof_intel2.webp.asset.json";
import intel3 from "@/assets/proof/proof_intel3.webp.asset.json";
import intel4 from "@/assets/proof/proof_intel4.webp.asset.json";
import ven1 from "@/assets/proof/proof_ven1.webp.asset.json";
import ven2 from "@/assets/proof/proof_ven2.webp.asset.json";
import ven3 from "@/assets/proof/proof_ven3.webp.asset.json";
import ven4 from "@/assets/proof/proof_ven4.webp.asset.json";
import tech1 from "@/assets/proof/proof_tech1.webp.asset.json";
import tech2 from "@/assets/proof/proof_tech2.webp.asset.json";
import tech3 from "@/assets/proof/proof_tech3.webp.asset.json";
import tech4 from "@/assets/proof/proof_tech4.webp.asset.json";
import ppl1 from "@/assets/proof/proof_ppl1.webp.asset.json";
import ppl2 from "@/assets/proof/proof_ppl2.webp.asset.json";
import ppl3 from "@/assets/proof/proof_ppl3.webp.asset.json";
import ppl4 from "@/assets/proof/proof_ppl4.webp.asset.json";

export type Piece = { src: string; alt: string };
const p = (a: { url: string }, alt: string): Piece => ({ src: a.url, alt });

export const PROOF: Record<string, Piece[]> = {
  brand: [p(brand1, "Example: brand identity system for a premium tea company"), p(brand2, "Example: brand guidelines for a boutique hotel"), p(brand3, "Example: packaging for a skincare launch"), p(brand4, "Example: shopping bag and tag for a fashion label")],
  growth: [p(growth2, "Example: city billboard campaign for a smartphone launch"), p(growth1, "Example: social media grid for a restaurant brand"), p(growth3, "Example: reel ad for a sneaker brand"), p(growth4, "Example: launch email and landing page for skincare")],
  intelligence: [p(intel1, "Example: business intelligence dashboard with store map"), p(intel2, "Example: market research report with competitor analysis"), p(intel3, "Example: customer funnel and retention analytics"), p(intel4, "Example: customer journey mapping workshop wall")],
  ventures: [p(ven1, "Example: new retail store for a home decor brand"), p(ven2, "Example: market expansion plan presentation"), p(ven3, "Example: new healthy snacks line on shelf"), p(ven4, "Example: pop-up launch event for a coffee brand")],
  technology: [p(tech1, "Example: e-commerce website for an ethnic wear label"), p(tech2, "Example: food ordering mobile app screens"), p(tech3, "Example: cRM sales pipeline software"), p(tech4, "Example: clinic appointment booking app")],
  people: [p(ppl1, "Example employer branding and careers page"), p(ppl2, "Example: organisation chart and role framework"), p(ppl3, "Example: employee onboarding kit"), p(ppl4, "Example recruitment dashboard")],
};
