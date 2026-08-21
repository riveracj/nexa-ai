export type Preset = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  bestFor: string;
  output: string;
};

export const PRESETS: Preset[] = [
  {
    id: "outfit-showcase",
    name: "Outfit Showcase",
    tagline: "Highlight the outfit",
    description: "Full-body presentation with clean fashion composition.",
    bestFor: "Lookbooks",
    output: "Image + Video",
  },
  {
    id: "fashion-editorial",
    name: "Fashion Editorial",
    tagline: "Premium fashion photography",
    description: "Magazine-style shots with dramatic compositions.",
    bestFor: "Campaigns",
    output: "Image",
  },
  {
    id: "product-modeling",
    name: "Product Modeling",
    tagline: "Commercial presentation",
    description: "A model wearing and presenting your specific product.",
    bestFor: "E-commerce",
    output: "Image + Video",
  },
  {
    id: "lifestyle-fashion",
    name: "Lifestyle Fashion",
    tagline: "Natural scene",
    description: "Realistic environments, casual style, natural poses.",
    bestFor: "Social media",
    output: "Image + Video",
  },
  {
    id: "fashion-reel",
    name: "Fashion Reel",
    tagline: "Made for short video",
    description: "Vertical 9:16 composition with motion-ready poses.",
    bestFor: "Reels & TikTok",
    output: "Video-first",
  },
];

export type Style = { id: string; name: string; mood: string; description: string };

export const STYLES: Style[] = [
  { id: "studio", name: "Studio Clean", mood: "Minimal", description: "Seamless backdrop, controlled lighting." },
  { id: "street", name: "Street Urban", mood: "Edgy", description: "City textures, raw energy." },
  { id: "luxury", name: "Luxury", mood: "Premium", description: "Rich tones, high-end atmosphere." },
  { id: "lifestyle", name: "Lifestyle", mood: "Natural", description: "Warm daylight, candid feel." },
  { id: "editorial", name: "Editorial", mood: "Magazine", description: "Bold art direction, striking contrast." },
];

export type Motion = { id: string; name: string; description: string };

export const MOTIONS: Motion[] = [
  { id: "subtle", name: "Subtle Movement", description: "Gentle motion, fabric drift." },
  { id: "walking", name: "Walking", description: "Confident runway stride." },
  { id: "outfit", name: "Outfit Movement", description: "Garment flows and turns." },
  { id: "camera", name: "Camera Movement", description: "Slow push-in around the model." },
];

export const ASPECTS = ["9:16", "1:1", "16:9"] as const;
export const DURATIONS = [5, 8, 10] as const;

export type ProjectStatus = "Completed" | "Generating" | "Draft";

export type Project = {
  id: string;
  name: string;
  presetId: string;
  styleId: string;
  status: ProjectStatus;
  updated: string;
};

export const PROJECTS: Project[] = [
  { id: "p1", name: "Autumn Lookbook 01", presetId: "outfit-showcase", styleId: "studio", status: "Completed", updated: "2h ago" },
  { id: "p2", name: "Vogue Test Shoot", presetId: "fashion-editorial", styleId: "editorial", status: "Completed", updated: "5h ago" },
  { id: "p3", name: "Sneaker Drop — Nova", presetId: "product-modeling", styleId: "street", status: "Generating", updated: "just now" },
  { id: "p4", name: "Coffee Run Series", presetId: "lifestyle-fashion", styleId: "lifestyle", status: "Draft", updated: "1d ago" },
  { id: "p5", name: "Summer Reel Pack", presetId: "fashion-reel", styleId: "luxury", status: "Completed", updated: "2d ago" },
  { id: "p6", name: "Denim Campaign v2", presetId: "outfit-showcase", styleId: "editorial", status: "Draft", updated: "3d ago" },
];

export const TEMPLATES = [
  { id: "t1", name: "Studio Model", presetId: "outfit-showcase", styleId: "studio" },
  { id: "t2", name: "Streetwear", presetId: "lifestyle-fashion", styleId: "street" },
  { id: "t3", name: "Luxury Campaign", presetId: "fashion-editorial", styleId: "luxury" },
  { id: "t4", name: "E-commerce", presetId: "product-modeling", styleId: "studio" },
  { id: "t5", name: "Instagram Fashion", presetId: "lifestyle-fashion", styleId: "lifestyle" },
  { id: "t6", name: "TikTok Fashion", presetId: "fashion-reel", styleId: "street" },
  { id: "t7", name: "Runway", presetId: "fashion-editorial", styleId: "editorial" },
  { id: "t8", name: "Casual Lifestyle", presetId: "lifestyle-fashion", styleId: "lifestyle" },
];

export function getPreset(id: string): Preset {
  return PRESETS.find((p) => p.id === id) ?? PRESETS[0];
}

export function getStyle(id: string): Style {
  return STYLES.find((s) => s.id === id) ?? STYLES[0];
}
