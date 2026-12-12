import type { Article } from "@/lib/api/types";
import { ph } from "./images";

/**
 * Sample editorial content for ARK.
 * It makes no factual claims about real places, people or markets and is not professional advice.
 */
export const articles: Article[] = [
  {
    slug: "reading-a-house-from-the-street",
    title: { en: "Reading a house from the street" },
    excerpt: {
      en: "Before you step inside, the facade has already told you a great deal. A short guide to looking.",
    },
    category: { en: "Architecture" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-09-18T12:00:00Z",
    readMinutes: 6,
    image: ph(12, "A modern house seen from the street"),
    body: {
      en: [
        "Stand across the road for a full minute before you ring the bell. A house is a composition, and the street is the best place to see how it was composed: where the mass is heaviest, where it opens, and where it keeps its distance.",
        "Start with the roofline. A low, wide roof often belongs to a home meant to sit close to the ground and to its garden. A tall, narrow one suggests rooms stacked to catch light or a view. Neither is better, but each promises a different kind of life inside.",
        "Look next at the rhythm of openings. Windows that repeat evenly suggest a plan of equal rooms. Windows that vary in size usually mean someone decided which rooms deserved more sky. Ask yourself whether the largest opening faces the quietest side.",
        "Materials age differently. Timber greys, brick darkens, render stains where water runs. None of that is a flaw, but it tells you where the building has been working hardest and what kind of care it will want.",
        "Notice the threshold: the path, the step, the door. The way a house receives you is the way it will greet you every evening. A generous, sheltered entrance is worth more than most people think when they are carrying shopping in the rain.",
        "Finally, read the neighbours. The best houses talk to the street without shouting at it. If the facade, the fence and the planting seem to agree with the buildings beside them, the setting is likely to feel settled.",
      ],
    },
  },
  {
    slug: "light-is-the-cheapest-luxury",
    title: { en: "Light is the cheapest luxury" },
    excerpt: {
      en: "Why designers obsess over orientation, and how to judge daylight on a single visit.",
    },
    category: { en: "Design" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-08-27T12:00:00Z",
    readMinutes: 5,
    image: ph(19, "A bright interior with large windows"),
    body: {
      en: [
        "Surfaces can be changed, kitchens can be replaced, walls can be moved. Daylight is the one quality that is almost impossible to buy afterwards. That is why careful designers think about orientation before they think about finishes.",
        "On a viewing, ask which way each room faces and then check it with your own eyes. In the northern hemisphere, south-facing rooms tend to receive the longest sun; north-facing ones hold a cooler, steadier light that many artists prefer. Neither is wrong.",
        "Visit at more than one hour if you can. A room that glows at noon may be dim by five. If a second visit is not possible, ask to see the home in the late afternoon, when the evening routine of a household actually happens.",
        "Look at how light travels. An open stair, a glazed door or a high window can borrow brightness from one room and lend it to the next. Deep floor plans with a single window wall often need this kind of help.",
        "Finally, consider the shade you cannot see: trees that will grow, buildings that may rise. A garden that is bright in winter can be dense in summer, and the reverse can also be true.",
      ],
    },
  },
  {
    slug: "a-calm-guide-to-moving-day",
    title: { en: "A calm guide to moving day" },
    excerpt: {
      en: "Six weeks, one list and a few small rituals that make moving feel less like a siege.",
    },
    category: { en: "Moving" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-08-04T12:00:00Z",
    readMinutes: 6,
    image: ph(2, "A quiet street at the start of a new chapter"),
    body: {
      en: [
        "Moving is mostly a problem of sequence. Done in the right order, it is a series of small, ordinary tasks. Done all at once, it is a crisis. A six-week rhythm turns the second into the first.",
        "In the first two weeks, decide what is leaving the household. Sell, donate or recycle before you pack anything. Every box you never fill is a box you never carry, never pay to carry, and never unpack.",
        "In the middle weeks, handle the paperwork: addresses, utilities, subscriptions, school or work notifications. Keep a single list and tick it as you go. A list on paper beside the kettle is often more reliable than any app.",
        "In the final week, pack by room and label by destination, not by content. A box marked kitchen, top shelf, is more useful to a tired helper than a box marked glasses and kettle.",
        "Prepare an essentials bag that travels with you: chargers, medicines, bedding for the first night, a few tools and something for a first meal. You will not want to search for any of these at nine in the evening.",
        "On the day itself, walk the empty home once more. Take a last photograph, say a short goodbye, and leave it ready for the next household. Endings done kindly make the arrival easier.",
      ],
    },
  },
  {
    slug: "how-to-compare-three-homes",
    title: { en: "How to compare three homes without losing your mind" },
    excerpt: {
      en: "A simple method for property discovery: same questions, same order, same notes.",
    },
    category: { en: "Property discovery" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-07-15T12:00:00Z",
    readMinutes: 5,
    image: ph(20, "A living room prepared for a viewing"),
    body: {
      en: [
        "After the third viewing, most people cannot remember which kitchen belonged to which house. The remedy is not a better memory but a better method, and it fits on one page.",
        "Before you start, write down five things that matter most to you. Three might be practical, such as space, light and commute. Two might be about feeling, such as calm or a place to host friends. This list is your compass.",
        "At each visit, ask the same questions in the same order and note the answers immediately. Take three photographs from the same positions: the entrance, the main living space and the view from the largest window.",
        "Score each home out of five against your list the same evening, not the next week. Impressions fade quickly, and the charm of the last house can quietly erase the faults of the first.",
        "Use a side-by-side view to compare measures that are comparable, and leave the rest to judgement. A number cannot tell you which hallway feels welcoming. It can tell you which one is wider.",
        "If two homes remain close, return to the one you keep describing in the longer sentences. The home you talk about most easily is often the one you imagine living in.",
      ],
    },
  },
  {
    slug: "choosing-a-neighborhood-by-pace",
    title: { en: "Choosing a neighbourhood by its pace" },
    excerpt: {
      en: "Streets have tempos. Learning to hear them is the quickest way to find where you belong.",
    },
    category: { en: "Neighborhoods" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-06-30T12:00:00Z",
    readMinutes: 5,
    image: ph(4, "A tree-lined residential street"),
    body: {
      en: [
        "Every neighborhood has a pace. Some wake early with bakeries and school runs, others stay up late and sleep in. Neither is better, but a mismatch between your rhythm and the street's can wear you down quietly.",
        "Visit on three occasions: a weekday morning, a weekday evening and a weekend afternoon. Watch who is on the pavement, how fast they walk and whether anyone lingers. Lingering is a good sign for a place.",
        "Listen. Count the sounds you can name from the pavement, then from the garden or balcony of the home you like. A little noise is life; constant noise is a cost you pay every day.",
        "Walk your real errands. Time the route to the shop you will use, the stop you will wait at, the park you imagine visiting. Maps compress distance; legs do not.",
        "Sample indicators such as walkability or greenery can be a helpful starting point, but treat them as prompts for your own observation. On this demo site they are invented scores, labelled as such.",
      ],
    },
  },
  {
    slug: "mortgage-basics-in-plain-words",
    title: { en: "Home loan basics in plain words" },
    excerpt: {
      en: "Principal, interest, term and deposit explained simply. General education only, not financial advice.",
    },
    category: { en: "Finance basics" },
    author: { en: "Editorial desk (sample)" },
    date: "2026-06-10T12:00:00Z",
    readMinutes: 7,
    image: ph(10, "Hills and a house at dusk"),
    body: {
      en: [
        "This is general education written for a demo site. It is not financial advice, and terms and rules differ widely between lenders and places. Speak to a qualified professional before making decisions.",
        "A home loan has two main parts. The principal is the amount you borrow. The interest is the price of borrowing it, usually expressed as a yearly rate. Each payment normally repays some of both.",
        "The term is how long you take to repay. A longer term lowers each payment but usually means paying more interest in total. A shorter term raises the payment and lowers the total cost. The right balance depends on your budget and your comfort.",
        "The deposit is the part of the price you pay yourself. A larger deposit means a smaller loan and, often, easier terms. It also lowers the monthly payment, which is useful when other costs rise.",
        "Remember the costs around the loan: fees, taxes, insurance, maintenance and moving. A calm budget includes them from the start so there are no surprises later.",
        "Rates can be fixed for a period or can vary. A fixed rate gives certainty; a variable rate can move up or down. Which suits you depends on how much uncertainty you can comfortably carry.",
        "The calculator on this site is a simple illustration of how these ideas combine. Change the price, deposit, rate and term to feel how each lever moves the monthly figure, and then ask a professional for a real quotation.",
      ],
    },
  },
];
