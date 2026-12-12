import type { PropertyImage } from "@/lib/api/types";

function concept(name: string, width: number, height: number, en: string): PropertyImage {
  return {
    src: "/images/ark/" + name + ".webp", width, height, alt: { en },
    caption: { en: "AI-generated illustration" },
  };
}

export const arkImages = {
  hero: concept("mumbai-waterfront-hero", 1774, 887, "Limestone residential towers with planted terraces beside the Arabian Sea in a Mumbai waterfront concept"),
  apartment: concept("mumbai-bandra-apartments", 1440, 960, "Bandra apartment concept with terracotta jaali screens and planted balconies on a leafy street"),
  villa: concept("mumbai-malabar-villa", 1440, 960, "Basalt and teak villa concept with a shaded verandah above the Mumbai coastline"),
  living: concept("mumbai-seafront-living", 1440, 960, "Mumbai living room concept with cane chairs and woven textiles beside a broad sea-facing window"),
  chembur: concept("mumbai-chembur-residences", 1440, 960, "Chembur apartment concept with red-brick balconies, a shaded walkway and stepped gardens"),
  gardens: concept("mumbai-borivali-gardens", 1440, 960, "Borivali apartment concept with ochre balconies around a planted courtyard and distant hillside"),
  skyline: concept("mumbai-worli-tower", 1440, 960, "Worli tower concept with a ribbed metal façade and illuminated rooftop terraces at blue hour"),
};
