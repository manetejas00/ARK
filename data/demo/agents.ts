import type { Agent } from "@/lib/api/types";

/** Sample adviser profiles. */
export const agents: Agent[] = [
  {
    id: "ag-1", slug: "lina-haddad", name: { en: "Lina Haddad" },
    role: { en: "Senior Property Advisor (demo)" },
    languages: ["en", "fr"], phone: "", email: "",
    bio: { en: "Demo profile. Specialises in hillside villas and architect-designed houses." },
    specialties: [{ en: "Villas" }, { en: "Architect-designed" }],
    neighborhoods: ["cedar-heights", "garden-terraces"], isDemo: true,
  },
  {
    id: "ag-2", slug: "omar-vasquez", name: { en: "Omar Vasquez" },
    role: { en: "Apartment and Villa Adviser (sample)" },
    languages: ["en", "es"], phone: "", email: "",
    bio: { en: "Sample profile covering villas in Juhu and apartments in Bandra West." },
    specialties: [{ en: "Villas" }, { en: "Lofts" }],
    neighborhoods: ["saltwater-point", "harbor-row"], isDemo: true,
  },
  {
    id: "ag-3", slug: "mara-okafor", name: { en: "Mara Okafor" },
    role: { en: "Penthouse & Skyline Advisor (demo)" },
    languages: ["en", "fr"], phone: "", email: "",
    bio: { en: "Demo profile. High-floor apartments and penthouses." },
    specialties: [{ en: "Penthouses" }, { en: "Investment" }],
    neighborhoods: ["skyline-district"], isDemo: true,
  },
  {
    id: "ag-4", slug: "yusuf-tan", name: { en: "Yusuf Tan" },
    role: { en: "Family Homes Advisor (demo)" },
    languages: ["en"], phone: "", email: "",
    bio: { en: "Demo profile. Family homes, schools and relocation." },
    specialties: [{ en: "Family homes" }, { en: "Relocation" }],
    neighborhoods: ["meridian-park", "old-quarter"], isDemo: true,
  },
  {
    id: "ag-5", slug: "sofia-brandt", name: { en: "Sofia Brandt" },
    role: { en: "New Developments Lead (demo)" },
    languages: ["en"], phone: "", email: "",
    bio: { en: "Demo profile. Off-plan launches and construction updates." },
    specialties: [{ en: "Off-plan" }, { en: "Land" }],
    neighborhoods: ["quarry-lane", "harbor-row"], isDemo: true,
  },
  {
    id: "ag-6", slug: "karim-nasser", name: { en: "Karim Nasser" },
    role: { en: "Lettings Manager (demo)" },
    languages: ["en"], phone: "", email: "",
    bio: { en: "Demo profile. Rentals, landlord services and property management." },
    specialties: [{ en: "Rentals" }, { en: "Landlords" }],
    neighborhoods: ["old-quarter", "harbor-row"], isDemo: true,
  },
];
