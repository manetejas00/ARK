export const featuredDevelopments = [
  {
    slug: "aaradhya-parkwood",
    name: "Aaradhya Parkwood",
    locality: "Mira Road East",
    developer: "MICL",
    description: "A residential development by MICL in Mira Road East, Thane.",
    sourceUrl: "https://www.micl.com/project/aaradhya-parkwood/",
  },
  {
    slug: "oberoi-sky-city",
    name: "Sky City",
    locality: "Borivali East",
    developer: "Oberoi Realty",
    description: "Oberoi Realty’s residential development off the Western Express Highway in Borivali East.",
    sourceUrl: "https://stockdiscovery.s3.amazonaws.com/insight/india/6363/Annual%20Report/AR-25.pdf#page=35",
  },
  {
    slug: "salasar-kasturi-solitaire",
    name: "Salasar Kasturi Solitaire",
    locality: "Bhayandar West",
    developer: "Salasar Group",
    description: "A residential development in Bhayandar West listed by Salasar Group with 1 and 2 BHK homes.",
    sourceUrl: "https://www.salasarbuilders.com/projects",
  },
  {
    slug: "godrej-reserve",
    name: "Godrej Reserve",
    locality: "Kandivali East",
    developer: "Godrej Properties",
    description: "A residential development by Godrej Properties on Akurli Road in Kandivali East.",
    sourceUrl: "https://www.godrejproperties.com/mumbai/residential/godrej-reserve",
  },
];

export type FeaturedDevelopment = (typeof featuredDevelopments)[number];
