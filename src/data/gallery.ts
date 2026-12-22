import type { GalleryCategoryId, GalleryImage } from "@/lib/types";

export const galleryCategories: { id: GalleryCategoryId; label: string }[] = [
  { id: "meals", label: "Traditional Meals" },
  { id: "weddings", label: "Wedding Catering" },
  { id: "tiffin", label: "Breakfast and Tiffin" },
  { id: "sweets", label: "Sweets and Desserts" },
  { id: "buffet", label: "Buffet and Service" },
  { id: "counters", label: "Food Counters" },
  { id: "setups", label: "Event Setups" },
];

/** Illustrative stock imagery; replace with SR Catering's own event photographs when available. */
export const galleryImages: GalleryImage[] = [
  { id: "g-sadya", image: "sadya-art", category: "meals", caption: "A South Indian thali with banana leaf", shape: "landscape" },
  { id: "g-leaf-meal", image: "banana-leaf-meal", category: "meals", caption: "Rice and sides on a banana leaf", shape: "landscape" },
  { id: "g-thali", image: "sadya-feast", category: "meals", caption: "A royal thali with appam and papad", shape: "square" },
  { id: "g-home-meal", image: "karnataka-plantain", category: "meals", caption: "A home-style lunch plate", shape: "square" },
  { id: "g-stage", image: "wedding-stage", category: "weddings", caption: "A ballroom wedding ceremony", shape: "landscape" },
  { id: "g-mandap", image: "wedding-mandap", category: "weddings", caption: "A red and gold mandap", shape: "landscape" },
  { id: "g-marigold", image: "marigold-garland", category: "weddings", caption: "Marigolds for the celebration", shape: "square" },
  { id: "g-dosa", image: "dosa-a", category: "tiffin", caption: "Masala dosa with chutneys", shape: "landscape" },
  { id: "g-dosa-b", image: "dosa-b", category: "tiffin", caption: "A crisp cone dosa", shape: "square" },
  { id: "g-idli", image: "hero-feast", category: "tiffin", caption: "Idli with sambar and chutneys", shape: "landscape" },
  { id: "g-idli-leaf", image: "idli-sambar-b", category: "tiffin", caption: "Idli on a banana leaf", shape: "square" },
  { id: "g-vadai", image: "vadai-a", category: "tiffin", caption: "Medu vadai with sambar", shape: "landscape" },
  { id: "g-breakfast", image: "thali-veg", category: "tiffin", caption: "A full breakfast table", shape: "landscape" },
  { id: "g-appam", image: "appam", category: "tiffin", caption: "Appam with curries", shape: "landscape" },
  { id: "g-mysore", image: "mysore-pak", category: "sweets", caption: "Mysore pak and a lit diya", shape: "landscape" },
  { id: "g-laddu", image: "laddu", category: "sweets", caption: "Laddus by lamplight", shape: "square" },
  { id: "g-jamun", image: "gulab-jamun", category: "sweets", caption: "Gulab jamun with pistachio", shape: "landscape" },
  { id: "g-sweets", image: "sweets-mix", category: "sweets", caption: "Cashew sweets on a gold tray", shape: "square" },
  { id: "g-buffet", image: "corporate-buffet", category: "buffet", caption: "An elegant buffet table", shape: "landscape" },
  { id: "g-buffet-b", image: "buffet-service", category: "buffet", caption: "Hot dishes ready to serve", shape: "landscape" },
  { id: "g-masala-vadai", image: "vadai-b", category: "counters", caption: "Masala vadai, hot from the counter", shape: "landscape" },
  { id: "g-murukku", image: "murukku-a", category: "counters", caption: "Murukku on a brass plate", shape: "landscape" },
  { id: "g-coffee", image: "filter-coffee", category: "counters", caption: "South Indian filter coffee", shape: "square" },
  { id: "g-reception", image: "reception-table", category: "setups", caption: "A candlelit reception table", shape: "landscape" },
];
