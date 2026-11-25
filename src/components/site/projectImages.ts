import ofHome from "@/assets/work/of_home.webp.asset.json";
import ofWho from "@/assets/work/of_who.webp.asset.json";
import ofWhy from "@/assets/work/of_why.webp.asset.json";
import appServices from "@/assets/work/app_services.webp.asset.json";
import appPlan from "@/assets/work/app_plan.webp.asset.json";
import aiHome from "@/assets/work/ai_home.webp.asset.json";
import aiProcess from "@/assets/work/ai_process.webp.asset.json";
import aiCollection from "@/assets/work/ai_collection.webp.asset.json";
import aiShop from "@/assets/work/ai_shop.webp.asset.json";
import aiProduct from "@/assets/work/ai_product.webp.asset.json";
import aiLookbook from "@/assets/work/ai_lookbook.webp.asset.json";
import aiCraft from "@/assets/work/ai_craft.webp.asset.json";

export type Shot = { src: string; alt: string; kind: string; w: number; h: number };
/* Genuine screenshots of the live projects, per project slug. First is the cover. */
export const SHOTS: Record<string, Shot[]> = {
  onlyfounders: [
    { src: ofHome.url, alt: "OnlyFounders homepage: 'We're your pit crew. Every pit stop, covered.' with illustrated agent crew", kind: "Website", w: 1440, h: 900 },
    { src: appServices.url, alt: "OnlyFounders app: services dashboard showing pitch deck progress and what is waiting on the founder", kind: "Product dashboard", w: 1600, h: 1000 },
    { src: appPlan.url, alt: "OnlyFounders app: the founder approves the plan once before the work starts", kind: "App flow", w: 1560, h: 1040 },
    { src: ofWho.url, alt: "OnlyFounders positioning: 'Not a tool. An AI-native startup incubator. Outcomes, not software.'", kind: "Positioning & messaging", w: 1440, h: 900 },
    { src: ofWhy.url, alt: "OnlyFounders storytelling section: 'Speed isn't the problem anymore. Getting it right is.'", kind: "Product storytelling", w: 1440, h: 900 },
  ],
  "artee-and-i": [
    { src: aiHome.url, alt: "A&I homepage: 'Where an idea becomes a piece.' over a cutwork wrap", kind: "Brand & homepage", w: 1440, h: 900 },
    { src: aiProduct.url, alt: "A&I product page for the Girih Cutwork Ombré Wrap with sizes and pre-order details", kind: "Product detail page", w: 1440, h: 900 },
    { src: aiCollection.url, alt: "A&I collection section featuring the Girih Cutwork Ombré Wrap", kind: "Collection architecture", w: 1440, h: 900 },
    { src: aiShop.url, alt: "A&I ecommerce storefront listing the collection", kind: "Ecommerce storefront", w: 1440, h: 900 },
    { src: aiProcess.url, alt: "A&I brand point of view: 'We begin with the idea.'", kind: "Brand storytelling", w: 1440, h: 900 },
    { src: aiLookbook.url, alt: "A&I lookbook page", kind: "Lookbook", w: 1440, h: 900 },
    { src: aiCraft.url, alt: "A&I craft page about the hands and techniques behind each piece", kind: "Craft storytelling", w: 1440, h: 900 },
  ],
};
