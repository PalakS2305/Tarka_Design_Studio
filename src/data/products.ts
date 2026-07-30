import type { Product } from "../types/product";

// NOTE: images come from LoremFlickr, a free service that serves real,
// Creative-Commons-licensed Flickr photos matched to keywords (so you get
// actual clothing/people-wearing-clothes shots instead of random photos).
// `lock` just fixes which matching photo is returned so it doesn't change
// on every reload. Swap any URL below for your own product photography
// whenever you have it — nothing else in the app needs to change.
const img = (keywords: string, n: number) =>
  Array.from(
    { length: n },
    (_, i) => `https://loremflickr.com/900/1100/${keywords}?lock=${i + 1}`,
  );

export const products: Product[] = [
  {
    id: "field-overcoat",
    name: "Field Overcoat",
    price: 8900,
    category: "Outerwear",
    shortDescription: "Brushed wool-blend coat with a storm collar.",
    description:
      "Cut from a heavyweight wool-blend twill, the Field Overcoat is built for long walks in short daylight. A storm collar and interior wind-guard keep the chill out, while the raglan sleeve gives full range of motion under a knit layer. Fully lined, horn-effect buttons, two welt pockets.",
    images: img("overcoat,wool,mensfashion", 3),
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", hex: "#3a3a38" },
      { name: "Camel", hex: "#b98d55" },
    ],
    isNew: true,
  },
  {
    id: "ribbed-merino-jumper",
    name: "Ribbed Merino Jumper",
    price: 3200,
    category: "Knitwear",
    shortDescription: "Fine-gauge merino with a ribbed crew neck.",
    description:
      "Spun from 100% extra-fine merino, this jumper is knitted in a fine 14-gauge for a clean, close silhouette that layers well under a coat. Ribbed crew neck, cuffs and hem hold their shape wash after wash.",
    images: img("sweater,knitwear,fashion", 3),
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Moss", hex: "#4a5d45" },
      { name: "Ecru", hex: "#e7ddc9" },
      { name: "Ink", hex: "#1e1b16" },
    ],
    isNew: true,
  },
  {
    id: "oxford-shirt",
    name: "Brushed Oxford Shirt",
    price: 2400,
    category: "Shirts",
    shortDescription: "Soft-brushed cotton oxford, relaxed collar.",
    description:
      "A brushed cotton oxford with just enough weight to hold a crease without feeling stiff. Relaxed collar roll, single chest pocket, curved hem for wearing untucked.",
    images: img("oxfordshirt,mensfashion", 3),
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#f7f5f0" },
      { name: "Slate", hex: "#5c6670" },
    ],
  },
  {
    id: "garment-dyed-chino",
    name: "Garment-Dyed Chino",
    price: 2900,
    category: "Bottoms",
    shortDescription: "Tapered chino, garment-dyed for depth of colour.",
    description:
      "Woven from a mid-weight cotton twill and dyed after construction for a slightly faded, lived-in tone that only gets better with age. Tapered leg, gently curved waistband, hidden coin pocket.",
    images: img("chinos,pants,fashion", 3),
    sizes: ["28", "30", "32", "34", "36"],
    colors: [
      { name: "Clay", hex: "#b6402f" },
      { name: "Olive", hex: "#5c5f42" },
      { name: "Stone", hex: "#a39c8c" },
    ],
  },
  {
    id: "waxed-canvas-tote",
    name: "Waxed Canvas Tote",
    price: 1800,
    category: "Accessories",
    shortDescription: "Water-resistant canvas with full-grain leather straps.",
    description:
      "A waxed canvas tote built to take a daily beating. Full-grain leather straps and base rivets, an interior slip pocket for keys and cards, brass hardware that ages into the canvas over time.",
    images: img("totebag,canvas,leather", 3),
    sizes: ["One Size"],
    colors: [
      { name: "Field Green", hex: "#4a5d45" },
      { name: "Sand", hex: "#c9a876" },
    ],
  },
  {
    id: "wool-flannel-trouser",
    name: "Wool Flannel Trouser",
    price: 3400,
    category: "Bottoms",
    shortDescription: "Soft-brushed flannel, pleated front, wide leg.",
    description:
      "A wide-leg trouser cut from soft-brushed wool flannel. Single front pleat for movement, extended waistband tab closure, works equally well with boots or loafers.",
    images: img("trousers,wool,fashion", 3),
    sizes: ["28", "30", "32", "34", "36"],
    colors: [
      { name: "Charcoal", hex: "#3a3a38" },
      { name: "Ecru", hex: "#e7ddc9" },
    ],
  },
  {
    id: "cable-knit-cardigan",
    name: "Cable Knit Cardigan",
    price: 4200,
    category: "Knitwear",
    shortDescription: "Chunky cable-knit lambswool, horn buttons.",
    description:
      "A chunky cable-knit cardigan in pure lambswool. Full horn buttons down the front, ribbed shawl collar, generously cut for layering over a shirt.",
    images: img("cardigan,knitwear,fashion", 3),
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Oatmeal", hex: "#d8cdb6" },
      { name: "Moss", hex: "#4a5d45" },
    ],
    isNew: true,
  },
  {
    id: "linen-camp-shirt",
    name: "Linen Camp Shirt",
    price: 2200,
    category: "Shirts",
    shortDescription: "Airy European linen, open camp collar.",
    description:
      "Woven from lightweight European linen with an open camp collar and a boxy, relaxed fit. Coconut-shell buttons, single patch pocket, breathes easily in warm weather.",
    images: img("linenshirt,summerfashion", 3),
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sand", hex: "#c9a876" },
      { name: "White", hex: "#f7f5f0" },
      { name: "Clay", hex: "#b6402f" },
    ],
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);

export const categories = Array.from(new Set(products.map((p) => p.category)));
