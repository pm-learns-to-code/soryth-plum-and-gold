/* Portfolio pieces per division (4 each), used by SplitServices collages and WorkShowcase. */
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
  brand: [p(brand1, "Brand identity system for a premium tea company"), p(brand2, "Brand guidelines for a boutique hotel"), p(brand3, "Packaging for a skincare launch"), p(brand4, "Shopping bag and tag for a fashion label")],
  growth: [p(growth2, "City billboard campaign for a smartphone launch"), p(growth1, "Social media grid for a restaurant brand"), p(growth3, "Reel ad for a sneaker brand"), p(growth4, "Launch email and landing page for skincare")],
  intelligence: [p(intel1, "Business intelligence dashboard with store map"), p(intel2, "Market research report with competitor analysis"), p(intel3, "Customer funnel and retention analytics"), p(intel4, "Customer journey mapping workshop wall")],
  ventures: [p(ven1, "New retail store for a home decor brand"), p(ven2, "Market expansion plan presentation"), p(ven3, "New healthy snacks line on shelf"), p(ven4, "Pop-up launch event for a coffee brand")],
  technology: [p(tech1, "E-commerce website for an ethnic wear label"), p(tech2, "Food ordering mobile app screens"), p(tech3, "CRM sales pipeline software"), p(tech4, "Clinic appointment booking app")],
  people: [p(ppl1, "Leadership offsite workshop"), p(ppl2, "Organisation chart and role framework"), p(ppl3, "Employee onboarding kit"), p(ppl4, "Company town hall")],
};
