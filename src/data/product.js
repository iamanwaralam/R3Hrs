import { imageAssets } from "../constants/site.js";

export const productData = {
  id: "r3-hair-revitalizing-spray",
  sku: "R3-FRS-120ML",
  name: "R3 Hair Revitalizing Spray",
  slug: "r3-hair-revitalizing-spray",
  price: 300,
  priceValidUntil: "2026-12-31",
  compareAtPrice: 350,
  currency: "AED",
  size: "120 ml",
  image: imageAssets.product,
  shortDescription:
    "The First Structured Follicle Recovery System built to synchronize Redensyl®, AnaGain™, and Baicapil™ inside a cold-processed recovery platform.",
  bullets: [
    "Preserves synchronized active performance through cold-process discipline",
    "Built for twice-daily protocol adherence with a quiet, fast-drying format",
    "Framed as follicle recovery architecture, not cosmetic surface care"
  ],
  ingredients: ["Redensyl® 3%", "AnaGain™ 2%", "Baicapil™ 2%", "Piroctone Olamine 0.3%"],
  protocol: [
    "Apply 4–6 pumps directly to the scalp twice daily.",
    "Massage for 2–3 minutes to improve follicle-level coverage.",
    "Leave in to complete the recovery window. Do not rinse immediately."
  ]
};
