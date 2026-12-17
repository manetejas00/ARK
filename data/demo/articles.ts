import type { Article } from "@/lib/api/types";
import { ph } from "./images";

/**
 * Sample essays about the four Mumbai areas ARK covers.
 * Landmarks match the project notes. These pieces are not advice, and they do not set a flat's price.
 */
export const articles: Article[] = [
  {
    slug: "reading-a-house-from-the-street",
    title: { en: "Reading a Mumbai building from the street" },
    excerpt: {
      en: "Before the sample flat, the compound already tells you how a wing in Mira Road, Bhayandar, Borivali or Kandivali will feel.",
    },
    category: { en: "Architecture" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-09-18T12:00:00Z",
    readMinutes: 6,
    image: ph(12, "Illustrative photograph of a residential street"),
    body: {
      en: [
        "Stand outside the gate for a full minute before anyone shows you a flat. In these northern suburbs the street is usually the Western Express Highway, a station road, or a narrower lane behind a mall. The building’s relationship to that road matters more than the lobby marble.",
        "Start with the compound. A deep setback and a driveway that can hold a car without blocking the gate make daily life easier than a tower built to the edge of the plot. Watch how visitors, deliveries and school vans actually enter. If they queue on the public road, you will meet that queue every evening.",
        "Read the wings, not the hoarding. Mumbai projects are sold as one name and lived as one staircase. Ask which wing your flat is in, how many flats share the lift, and whether the lower floors sit behind a podium. A podium can give you a garden. It can also put the first homes in shade and push the bedrooms farther from the street trees.",
        "Look at the monsoon record on the building itself. Stains under chajjas, damp at the stilt parking, and ponding near the ramp show where water already goes. A new wing will not have that history. An occupied one will. Neither stain is a verdict, but it tells you what the society has been repairing.",
        "Then listen. Highway frontage in Borivali East or Kandivali East is a different home from a lane behind Maxus Mall in Bhayandar, or a plot near Dahisar Check Naka in Mira Road East. Open a window in the flat you are shown and stay quiet for a minute. The brochure will not include that sound.",
        "Finish at the threshold you will actually use: the ramp, the lobby, the lift, and the walk from the car park with shopping bags. A generous lobby that is a long walk from the flat is less useful than a short, covered route from the gate.",
      ],
    },
  },
  {
    slug: "light-is-the-cheapest-luxury",
    title: { en: "Daylight in a Mumbai flat" },
    excerpt: {
      en: "East, west, and the podium decide the light. A single afternoon visit is not enough.",
    },
    category: { en: "Design" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-08-27T12:00:00Z",
    readMinutes: 5,
    image: ph(19, "Illustrative photograph of a bright apartment interior"),
    body: {
      en: [
        "Kitchens and tiles can be changed. The light in a Mumbai apartment is mostly fixed by the wing, the floor, and the buildings next door. That is why it is worth judging before you talk about finishes.",
        "On a viewing, ask which way each room faces and then check it yourself. East-facing rooms catch the morning and are often kinder in the hot months. West-facing rooms take the long afternoon sun, which many families like in winter and tire of in April. A north side is steadier and cooler. A south side can be bright, and it can also look straight into the next tower.",
        "Visit once in the late afternoon if you can only go once. That is when school runs, cooking, and homework overlap. A living room that looks fine at noon can be glaring at five, or dim because the podium and the opposite wing block the sky. The day-to-night slider on an ARK project page is only a grade on the concept photo. It is not the building’s light.",
        "Ask what sits outside the window: a highway, an open podium, a service duct, or another flat a few metres away. In Borivali East and Kandivali East, a high floor can clear the neighbouring roofs and still hear the Western Express Highway. In Mira Road East and Bhayandar, a lower floor may feel more sheltered and also darker.",
        "Monsoon light is its own season. A home that relies on one window wall will feel smaller from June to September. Cross-ventilation, a dry balcony, and a window you can leave slightly open without the rain coming in are practical luxuries. Ask which side takes the rain.",
      ],
    },
  },
  {
    slug: "a-calm-guide-to-moving-day",
    title: { en: "Moving house in Mumbai before the rains" },
    excerpt: {
      en: "A six-week order for a shift between Mira Road, Bhayandar, Borivali and Kandivali.",
    },
    category: { en: "Moving" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-08-04T12:00:00Z",
    readMinutes: 6,
    image: ph(2, "Illustrative photograph of a quiet residential street"),
    body: {
      en: [
        "A move across these suburbs is mostly a problem of sequence. The Western Express Highway and the Western line will not rearrange themselves around your boxes. Six weeks is enough. One weekend is a crisis.",
        "In the first two weeks, decide what is not coming. Mumbai flats are sold and lived by carpet area, and a 2 BHK does not forgive a second sofa. Sell or give away furniture before you book a tempo. Every item you leave behind is one you do not carry up a lift.",
        "In the middle weeks, do the paperwork the building will actually ask for. Societies often want a no-objection letter, a move-in date, and a lift booking. Tell the secretary which day the truck arrives, and ask the hours when the service lift is free. Transfer the electricity and gas connection in the same fortnight, and keep the receipts in one folder.",
        "Plan the route, not just the pin. From Bhayandar or Mira Road toward Borivali, a Saturday truck can sit at Dahisar Check Naka. From Kandivali East, Akurli Road and the highway are different journeys. Visit the building once at the hour you intend to arrive, and time the walk from where a truck is allowed to stop.",
        "Pack by room, and mark the wing and flat number on every box. Label a small bag that stays with you: medicines, chargers, school papers, bedding for the first night, and a meal that does not need a gas connection. You will not want to open twenty boxes after the lift closes.",
        "If you can choose the month, move before the monsoon or after the heaviest weeks. Rain on an open truck, a wet ramp, and a dark staircase will undo a careful list. On the day, walk the empty home once, photograph the meter readings, and leave the keys as the society asked.",
      ],
    },
  },
  {
    slug: "how-to-compare-three-homes",
    title: { en: "How to compare three Mumbai flats" },
    excerpt: {
      en: "Same questions, same area basis, same evening notes. A method for the four suburbs ARK lists.",
    },
    category: { en: "Property discovery" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-07-15T12:00:00Z",
    readMinutes: 6,
    image: ph(20, "Illustrative photograph of a living room set for a viewing"),
    body: {
      en: [
        "After the third viewing, most people cannot remember which kitchen belonged to which wing. The remedy is one page of questions, asked in the same order, in Mira Road East, Bhayandar, Borivali East and Kandivali East alike.",
        "Write five things that matter before you leave home. Three can be practical: carpet area, the commute, and the floor. Two can be about daily life: a quiet bedroom, or a room for parents. This list is the compass. A sample price on ARK is not one of the five. Those figures are invented so the pages can be read, and each one is marked sample.",
        "At every flat, write the wing, the floor, the facing, the carpet area in square feet, the parking, and what is included in the price. Ask whether the rate is on carpet, built-up, or super built-up. A lower rate on a larger area basis can be the more expensive home. The project pages also show a locality range from Housing.com and an asking average from Square Yards. Those are area estimates, not the price of the flat in front of you.",
        "Take three photographs from the same places: the entrance of the flat, the living room toward the main window, and the view from that window. Note the sound with the window open. Score the flat against your five points the same evening. The last show flat is not automatically the best one.",
        "Use the compare view for the measures that can sit side by side, and leave the rest to the visit. ARK can line up a sample 2 BHK at Aaradhya Parkwood or Salasar Kasturi Solitaire with a sample 3 BHK at Sky City or Godrej Reserve. The table is a worksheet. The cost sheet from the developer is the document.",
        "If two homes are still close, go back to the one you describe in longer sentences: the walk to Mira Road or Bhayandar station, the evening at a Borivali mall, or the metro ride from Akurli. The flat you can picture on a Tuesday is the one to price properly.",
      ],
    },
  },
  {
    slug: "choosing-a-neighborhood-by-pace",
    title: { en: "The pace of four Mumbai suburbs" },
    excerpt: {
      en: "Mira Road East, Bhayandar West, Borivali East and Kandivali East do not share one timetable.",
    },
    category: { en: "Neighborhoods" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-06-30T12:00:00Z",
    readMinutes: 6,
    image: ph(4, "Illustrative photograph of a tree-lined residential street"),
    body: {
      en: [
        "These four places sit along the same northern corridor, and they do not move at the same speed. Visit each one on a weekday morning, a weekday evening, and a Sunday afternoon before you decide that a pin on the map is close enough.",
        "Mira Road East, around Dahisar Check Naka, is a crossing. The project notes for Aaradhya Parkwood point to the Western Express Highway and to Mira Road and Dahisar stations, with schools, a hospital, and Maxus Mall listed nearby by Housing.com. Come at the hour you would actually leave for work. The check naka is a different place at eight in the morning and at noon.",
        "Bhayandar West asks for an extra check. Salasar Kasturi Solitaire is described as behind Maxus Mall, while a Housing.com profile has listed Bhayandar East. Walk from the entrance you are shown to Bhayandar station, and do not treat a brochure address as settled until it matches the registered plan. The pace here is local streets and the mall, not the highway frontage of the next two suburbs.",
        "Borivali East is busier and more arranged around big destinations. Sky City’s notes point to Magathane, the Western Express Highway, a mall, a school, and a hospital. Time the walk from the tower you are shown to the station or the mall, not from the project gate on a map. A high floor can feel removed from the street and still live by the highway’s clock.",
        "Kandivali East, along Akurli Road, is the corridor Godrej Reserve describes: Metro Line 7 at Akurli and Poisar, the highway, schools, a hospital, and Growel’s 101 Mall. Ride the metro once at your real commuting hour. A Sunday afternoon in the mall is not that ride.",
        "Maps compress these trips. Your feet and the local train will not. A locality rate is also not a guide to pace. The figures on each project page are Housing.com and Square Yards snapshots for the area. They do not tell you whether the street outside the wing is somewhere you want to walk.",
      ],
    },
  },
  {
    slug: "mortgage-basics-in-plain-words",
    title: { en: "A Mumbai home loan in plain words" },
    excerpt: {
      en: "Principal, interest, tenure and the costs around a flat. General education only, not a loan offer.",
    },
    category: { en: "Finance basics" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-06-10T12:00:00Z",
    readMinutes: 7,
    image: ph(10, "Illustrative photograph of a home at dusk"),
    body: {
      en: [
        "This is general education for readers comparing homes in Mumbai. It is not a loan offer, a tax opinion, or a substitute for a lender and a lawyer. Rates, stamp duty, and eligibility change, and they depend on the borrower.",
        "A home loan has two main parts. The principal is the amount you borrow. The interest is the price of borrowing it, usually quoted as a yearly rate. Each EMI normally pays some of both. Early in the tenure, more of the EMI is interest. Later, more of it reduces the principal.",
        "Tenure is how long you take to repay. A longer tenure lowers the EMI and usually raises the interest you pay in total. A shorter tenure does the opposite. Choose the EMI you can still pay in a month when school fees, society dues, and a repair arrive together.",
        "The down payment is the share of the price you put in yourself. A larger down payment means a smaller loan. In a Mumbai purchase the price on the agreement is not the only cheque. Ask what sits outside it: stamp duty and registration in Maharashtra, society deposits, maintenance, parking, and any charge for the floor rise. Get those figures from the developer and your lawyer, not from a sample price on this site.",
        "Rates may be fixed for a while or linked to a benchmark that can move. A fixed rate is easier to budget. A floating rate can fall or rise. The right one is the uncertainty you can carry, which a calculator cannot see.",
        "The mortgage calculator on ARK only combines the price, deposit, rate, and years you type. Sample asking prices on the project pages are invented for the preview. Replace them with a dated cost sheet before you treat any EMI as real.",
      ],
    },
  },
];
