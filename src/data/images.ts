import { imageFiles, type ImageKey } from "./image-files.generated";
import type { ImageAsset } from "@/lib/types";

/**
 * Image catalog. Files and licences live in image-files.generated.ts (built from
 * scripts/images.manifest.json); alt text and focal points are curated here.
 * All photographs are illustrative stock from Unsplash, Pexels and Wikimedia Commons, not SR Catering events.
 */
const meta: Record<ImageKey, { alt: string; focal?: string }> = {
  "sadya-art": { alt: "A steel thali of South Indian curries, poriyal and sides beside a banana leaf", focal: "60% 40%" },
  "sadya-feast": { alt: "A grand South Indian thali with papad, appam and small bowls of curry", focal: "50% 45%" },
  "banana-leaf-meal": { alt: "Rice, curry, poriyal and appalam served on a fresh banana leaf", focal: "50% 55%" },
  "thali-veg": { alt: "A table spread with dosa, chutneys, sambar and filter coffee", focal: "50% 60%" },
  "thali-cropped": { alt: "Idli, medu vadai and crisp dosa served on steel plates", focal: "50% 65%" },
  "karnataka-plantain": { alt: "A plate of rice with sambar, rasam, poriyal and a cashew-topped sweet", focal: "50% 45%" },
  "hero-feast": { alt: "Soft idlis on a banana leaf with sambar and chutneys in clay bowls", focal: "50% 50%" },
  "idli-plated": { alt: "Idlis plated on a stone dish with sambar and chutneys in clay bowls", focal: "50% 50%" },
  "idli-sambar-b": { alt: "Three idlis on a banana leaf with coconut chutney and red chillies", focal: "50% 50%" },
  "dosa-a": { alt: "A golden masala dosa with potato masala, sambar and chutneys", focal: "50% 45%" },
  "dosa-b": { alt: "A crisp cone-folded dosa on a banana leaf with chutney and sambar", focal: "50% 50%" },
  "upma": { alt: "Rava upma with carrot and curry leaves on a white dish", focal: "40% 50%" },
  "poori": { alt: "Puffed pooris with a bowl of potato curry", focal: "50% 50%" },
  "vadai-a": { alt: "Crisp golden medu vadai with sambar and coconut chutney", focal: "50% 60%" },
  "vadai-b": { alt: "A stack of masala vadai on a banana leaf with onion rings and curry leaves", focal: "40% 50%" },
  "appam": { alt: "Lacy appam and papad surrounded by small bowls of curry", focal: "50% 50%" },
  "parotta": { alt: "Flaky parotta with a creamy curry and sliced onion on a black plate", focal: "50% 50%" },
  "veg-biryani": { alt: "Vegetable biryani in a brass bowl, garnished with fresh herbs", focal: "50% 50%" },
  "lemon-rice": { alt: "Bright yellow lemon rice with peanuts, curry leaves and lime", focal: "50% 50%" },
  "coconut-rice": { alt: "White rice tossed with cashews and curry leaves", focal: "50% 50%" },
  "curd-rice": { alt: "Curd rice in a black bowl with pomegranate seeds and curry leaves", focal: "50% 50%" },
  "beans-poriyal": { alt: "Glossy stir-fried green beans with red chilli", focal: "50% 50%" },
  "beetroot-poriyal": { alt: "Beetroot cooked with curry leaves, seen close up", focal: "50% 50%" },
  "paruppu": { alt: "Yellow dal tempered with dried red chillies in a brass bowl", focal: "50% 55%" },
  "mor-kuzhambu": { alt: "A pale yellow yoghurt curry with fresh curry leaves alongside", focal: "50% 70%" },
  "murukku-a": { alt: "Coiled murukku on a brass plate beside fresh flowers", focal: "60% 70%" },
  "gulab-jamun": { alt: "Gulab jamun stacked and dusted with coconut and pistachio", focal: "50% 70%" },
  "sweets-mix": { alt: "Silver-leafed cashew sweets on a gold tray", focal: "50% 60%" },
  "laddu": { alt: "Laddus stacked on a tray beside a lit brass lamp", focal: "40% 65%" },
  "corporate-buffet": { alt: "An elegant buffet with silver serving dishes and white flowers", focal: "50% 55%" },
  "buffet-service": { alt: "Open chafing dishes of hot food on a granite buffet counter", focal: "60% 60%" },
  "wedding-stage": { alt: "A flower-decorated wedding stage under a grand chandelier", focal: "50% 65%" },
  "wedding-mandap": { alt: "A red and gold wedding mandap in a decorated hall", focal: "50% 60%" },
  "reception-table": { alt: "A reception table set with tall candles, flowers and glassware", focal: "60% 60%" },
  "marigold-garland": { alt: "Fresh orange marigolds, used in South Indian celebrations", focal: "50% 50%" },
  "uttapam-plated": { alt: "Onion and tomato uttapam on a white plate with sambar and two chutneys", focal: "50% 50%" },
  "avial-b": { alt: "Avial, a mixed vegetable and coconut curry with curry leaves", focal: "50% 50%" },
  "carrot-poriyal": { alt: "A bowl of grated carrot poriyal with curry leaves and mustard seeds", focal: "50% 50%" },
  "idli-kempu": { alt: "Red-rice idlis with a bowl of spiced chutney on a banana leaf", focal: "60% 50%" },
  "mysore-pak": { alt: "Golden Mysore pak squares with a lit diya on a silk cloth", focal: "50% 55%" },
  "payasam-a": { alt: "A glass bowl of saffron-topped payasam beside raw rice on a leaf", focal: "55% 30%" },
  "filter-coffee": { alt: "Frothy South Indian filter coffee in a brass tumbler and davara", focal: "50% 50%" },
};

export function getImage(key: ImageKey): ImageAsset {
  const f = imageFiles[key];
  return { src: f.src, width: f.width, height: f.height, alt: meta[key].alt, focal: meta[key].focal, source: f.title };
}

export type { ImageKey };
export const allImageKeys = Object.keys(imageFiles) as ImageKey[];
