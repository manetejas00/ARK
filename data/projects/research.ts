export const research: Record<string, ProjectResearch> = {
  "aaradhya-parkwood": {
    "area": "Mira Road East",
    "average": "12,227",
    "range": "5,583–24,725",
    "asking": "17,800",
    "housing": "https://housing.com/price-trends/property-rates-for-buy-in-mira_road_mumbai-P23i2wh70p1ovki2b",
    "square": "https://www.squareyards.com/property-rates/mira-road-east-thane",
    "profile": "https://housing.com/in/buy/projects/page/329349-micl-aaradhya-parkwood-by-micl-group-in-mira-road-east",
    "address": "Near Dahisar Check Naka, Mira Road East, Mira Bhayandar 401107",
    "description": "For buyers comparing compact homes near the Dahisar crossing, MICL advertises 1 and 2 BHK layouts and an infinity pool. Check which facilities are included for your wing.",
    "nearby": "MICL identifies the Western Express Highway and Mira Road and Dahisar railway stations. Housing.com lists Cosmopolitan High School, Bhaktivedanta Hospital and Maxus Mall."
  },
  "oberoi-sky-city": {
    "area": "Borivali East",
    "average": "26,027",
    "range": "12,173–50,434",
    "asking": "35,200",
    "housing": "https://housing.com/price-trends/property-rates-for-buy-in-borivali_east_mumbai-P5gq48m0gk0aoo5gj",
    "square": "https://www.squareyards.com/property-rates/borivali-east-mumbai",
    "profile": "https://housing.com/in/buy/projects/page/325530-oberoi-sky-city-by-oberoi-realty-limited-in-borivali-east",
    "address": "Magathane, off Western Express Highway, Borivali East, Mumbai 400066",
    "description": "For households balancing shopping and a metro commute, compare the walk from your tower to Sky City Mall and Magathane station. Check the handover record for the specific tower.",
    "nearby": "Housing.com lists Sri Sri Ravishankar Vidya Mandir and Apex Multispeciality Hospitals. The Western Express Highway serves the area."
  },
  "salasar-kasturi-solitaire": {
    "area": "Bhayandar West",
    "average": "11,009",
    "range": "5,000–18,604",
    "asking": "16,500",
    "housing": "https://housing.com/price-trends/property-rates-for-buy-in-bhayandar_west_mira_bhayandar_mumbai-P640tdbw9at1xe142",
    "square": "https://www.squareyards.com/bhayandar-west-in-thane-overview-1348",
    "profile": "https://housing.com/in/buy/projects/page/291037-salasar-kasturi-solitaire-by-salasar-realtors-in-bhayandar-east",
    "address": "Behind Maxus Mall, Bhayandar West, Mira Bhayandar. Verify locality and PIN before visiting. Housing.com lists Bhayandar East.",
    "description": "If you are comparing homes near Maxus Mall, ask for the registered plan first. Salasar’s project table lists 1 and 2 BHK homes while its feature lists 2 and 3 BHK. Confirm the configuration and address in writing.",
    "nearby": "Salasar places the project behind Maxus Mall. Check the route to Bhayandar station from the confirmed site entrance. Other landmarks are withheld pending an address match."
  },
  "godrej-reserve": {
    "area": "Kandivali East",
    "average": "24,799",
    "range": "8,000–49,079",
    "asking": "31,750",
    "housing": "https://housing.com/price-trends/property-rates-for-buy-in-kandivali_east_mumbai-P3gud54sythbpsddd",
    "square": "https://www.squareyards.com/property-rates/kandivali-east-mumbai",
    "profile": "https://housing.com/in/buy/projects/page/315509-godrej-reserve-by-godrej-properties-ltd-in-kandivali-east",
    "address": "Akurli Road, Kandivali East, Mumbai 400101",
    "description": "For families looking along the Akurli Road corridor, Godrej markets three-bedroom homes, landscaped open space and pools. Ask which facilities will be open when your wing is handed over.",
    "nearby": "Godrej highlights Line 7 at Akurli and Poisar and the Western Express Highway. Housing.com lists Cambridge School, ACE Heart Hospital and Growel’s 101 Mall."
  }
};

type ProjectResearch = {
  area: string;
  average: string;
  range: string;
  asking: string;
  housing: string;
  square: string;
  profile: string;
  address: string;
  description: string;
  nearby: string;
};
