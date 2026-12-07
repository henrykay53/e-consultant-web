/* ------------------------------------------------------------------ *
 * SERVICES
 * We offer two services, both shown on the one /services page. Each
 * `id` doubles as the anchor of its section there (/services#<id>).
 *
 * `basePrice` is the starting price in naira. The final quote depends on
 * the factors in `pricingFactors` below and is agreed after inspection.
 *
 * Bed bugs are the flagship (`featured: true`) and also carry the
 * `highlights`, `protocol`, `prep` and `audiences` fields.
 * ------------------------------------------------------------------ */

export const services = [
  {
    id: "bed-bug-treatment",
    signsHeading: "How to tell you have bed bugs",
    icon: "bedBug",
    featured: true,
    title: "Bed Bug Treatment",
    basePrice: 250000,
    short: "A two-treatment programme that covers the whole room, timed to the hatch cycle and checked before we sign off.",
    details:
      "Bed bug treatment is the work we are best known for. Bed bugs hide in seams, joints and cracks, not just mattresses, and their eggs survive a single spray. So we treat the whole room system — frame, furniture, skirting and soft furnishings — twice, then come back to confirm they're gone.",
    metaTitle: "Bed Bug Treatment in Lagos",
    metaDescription:
      "Specialist bed bug treatment in Lagos for homes, short-lets and hotels: room-by-room inspection, two treatments timed to the hatch cycle, a final check.",
    highlights: [
      { icon: "search", title: "Every room checked", body: "Bed, frame, furniture, skirting and the rooms next door — not just the mattress." },
      { icon: "layers", title: "Two treatments", body: "The second, 10–14 days later, catches the bugs that hatch from eggs the first one couldn't reach." },
      { icon: "verify", title: "Checked before sign-off", body: "We inspect again before we sign the job off, so you're not left guessing." },
      { icon: "document", title: "Written instructions", body: "Preparation, laundering and re-entry steps in writing, so everyone in the home knows what to do." },
    ],
    protocol: [
      ["Call us", "Tell us where you're getting bitten, what you've seen and how many rooms are affected. We book a time to come out."],
      ["Room-by-room inspection", "We confirm it's bed bugs, find every harbourage point and check the rooms either side for spread."],
      ["Quote sent and agreed", "Only after the inspection do we send your quote, with the rooms and visits it covers. Nothing starts until you've agreed it."],
      ["First treatment", "Targeted treatment of the bed, frame, furniture, skirting and soft furnishings, with written re-entry times."],
      ["Second treatment", "10–14 days later, timed to catch the bugs that hatched from eggs after the first visit."],
      ["Final check", "A final inspection to check for any remaining activity before we sign the job off."],
    ],
    prep: [
      "Strip the beds and seal the linen in bags until we've finished",
      "Wash bedding and clothes from affected rooms on a hot wash and dry on high heat",
      "Clear everything from under the beds and empty bedside drawers",
      "Don't move to another room to sleep — it carries bed bugs with you",
      "Don't spray shop-bought insecticide first; it scatters them deeper into the furniture",
      "Tell us if anyone in the home is pregnant, a baby, asthmatic or has a weakened immune system",
    ],
    audiences: [
      { icon: "home", title: "Homes and estates", body: "Discreet visits, treatments that work around your family, and clear re-entry times." },
      { icon: "shortlet", title: "Short-lets and serviced apartments", body: "Treatment scheduled between bookings, so you can get back to hosting sooner." },
      { icon: "hotel", title: "Hotels, hostels and halls", body: "We treat affected rooms and check the rooms around them, so the problem isn't pushed next door. Scheduled programmes can be arranged." },
    ],
    signs: [
      "Small itchy bites in a line or cluster, usually on arms, shoulders or legs",
      "Rust-coloured spots on sheets or the mattress seam",
      "Tiny dark specks (droppings) along the mattress piping and bed frame joints",
      "Pale shed skins or tiny white eggs in the bed frame or behind the headboard",
      "A sweet, musty odour in a heavily infested room",
    ],
    includes: [
      "Room-by-room inspection including frames, joints, skirting and adjacent rooms",
      "Two targeted treatments of every harbourage point, 10–14 days apart",
      "Mattress, upholstery and soft-furnishing treatment",
      "Written preparation, laundering and re-entry instructions",
      "Verification inspection before sign-off",
    ],
    faqs: [
      {
        q: "Do I need to throw away my mattress?",
        a: "Usually not. Replacing the mattress without treating the frame and room simply moves the problem to the new one. We treat the mattress where it is.",
      },
      {
        topic: "results",
        q: "How many visits will it take?",
        a: "Two treatments and a verification check. Bed bug eggs survive a single treatment, so the second visit, 10–14 days later, catches the ones that hatched in between. Both visits are part of the job.",
      },
      {
        q: "Why didn't the spray I bought work?",
        a: "Shop sprays kill the bugs they touch and nothing else. Most of the population is hidden in joints and seams, and the eggs aren't affected. Spraying also scatters them into other rooms, which makes the job bigger.",
      },
      {
        topic: "leave",
        q: "Can we sleep in the room after treatment?",
        a: "Yes, once the room has been ventilated for the time we give you in writing — usually a few hours. Keep sleeping in your own bed; it draws any survivors onto treated surfaces.",
      },
      {
        q: "Can you treat a short-let between bookings?",
        a: "Yes. Tell us your booking calendar and we'll schedule both treatments around it.",
      },
    ],
  },
  {
    id: "general-fumigation",
    signsHeading: "When a full fumigation makes sense",
    icon: "fumigation",
    title: "General Fumigation",
    basePrice: 100000,
    short: "Whole-property treatment before you move in, after a build, or on a schedule for commercial premises.",
    details:
      "Whole-property treatment for the common household pests in one visit, with clear safety steps for people, pets and plants. A good choice before moving in, after a build, or on a schedule for commercial premises.",
    metaTitle: "Fumigation Services in Lagos",
    metaDescription:
      "Fumigation services in Lagos for homes, offices, schools and warehouses. Whole-property treatment, with clear re-entry guidance in writing.",
    signs: [
      "You are moving into a property and want a clean slate before furniture arrives",
      "Building work has just finished and dust has driven pests into the structure",
      "More than one pest type is present at the same time",
      "A commercial premises needs scheduled treatment for compliance or inspection",
    ],
    includes: [
      "Pre-treatment survey and a written preparation checklist",
      "Whole-property treatment: rooms, ceilings, drains, soakaway, compound and perimeter",
      "Space spraying and residual application appropriate to the building",
      "Clear re-entry timing and ventilation instructions in writing",
    ],
    faqs: [
      {
        topic: "leave",
        q: "How long before we can go back in?",
        a: "Typically 4–6 hours depending on the products used and how well the building ventilates. We give you the exact clearance time in writing before we start.",
      },
      {
        q: "Can you work overnight or at the weekend?",
        a: "Yes, by arrangement. For schools, restaurants and offices we can work outside opening hours so you lose as little trading time as possible.",
      },
    ],
  },
];

/** What moves a quote above the base price. Shown on the services page. */
export const pricingFactors = [
  { title: "Level of infestation", body: "A heavy, long-standing infestation takes more product and more time than an early one." },
  { title: "Size of the building", body: "Floor area, number of floors and the compound all add to the work." },
  { title: "Rooms, beds and furniture", body: "For bed bugs, each room, bed, sofa and piece of furniture is treated by hand, so the count matters." },
  { title: "Location and distance", body: "Jobs further from our base, or outside our usual areas, carry a travel cost." },
  { title: "Urgency", body: "Express, same-day or out-of-hours visits cost more than a booked slot." },
];

/** ₦250,000 */
export const formatNaira = (amount) => `₦${amount.toLocaleString("en-NG")}`;

export const locationLabels = {
  lagosIsland: "Lagos Island",
  lagosMainland: "Lagos Mainland",
};

/* ------------------------------------------------------------------ *
 * SERVICE AREAS
 * One page per area, because "fumigation in Lekki" is what people
 * actually search — not "pest control".
 * ------------------------------------------------------------------ */

export const serviceAreas = [
  {
    id: "lekki",
    name: "Lekki",
    zone: "lagosIsland",
    blurb:
      "Fumigation and pest control across Lekki Phase 1, Phase 2, Chevron, Agungi, Osapa London and the Lekki–Epe corridor.",
    context:
      "Lekki's mix of new-build estates and reclaimed low-lying land makes it particularly prone to termites and cockroaches. Freshly completed developments often bring termite activity in with untreated fill soil, and the high water table means drains and soakaways need attention as part of any serious treatment.",
    common: ["Termites in new builds", "Cockroaches", "Rodents in estates", "Bed bugs"],
  },
  {
    id: "ajah",
    name: "Ajah",
    zone: "lagosIsland",
    blurb:
      "Fumigation and pest control across Ajah, Sangotedo, Badore, Addo and the surrounding estates, where our office is based.",
    context:
      "Our office is at Renaissance Place in Good Homes Estate, so Ajah is the area we reach fastest. Rapid development here means a lot of properties sit next to cleared bush or active building sites, which pushes rodents and snakes toward occupied homes and makes perimeter treatment as important as indoor work.",
    common: ["Termites", "Rodents", "Snakes", "Cockroaches"],
  },
  {
    id: "victoria-island",
    name: "Victoria Island",
    zone: "lagosIsland",
    blurb:
      "Discreet commercial and residential fumigation for Victoria Island offices, apartments and hospitality.",
    context:
      "VI is dense, commercial and largely high-rise, so the work here is mostly scheduled out-of-hours treatment for offices, restaurants and serviced apartments. Shared service ducts and refuse areas mean a single untreated unit can re-infest a whole floor — treating the whole building together often matters more than treating one unit well.",
    common: ["Cockroaches in shared kitchens", "Rodents in service ducts", "Bed bugs in serviced apartments"],
  },
  {
    id: "ikoyi",
    name: "Ikoyi",
    zone: "lagosIsland",
    blurb:
      "Residential fumigation and termite protection for Ikoyi homes, apartments and estates.",
    context:
      "Ikoyi's older housing stock and mature tree cover mean termite work here is often about protecting genuinely valuable timber — roof structures, joinery and hardwood floors that are expensive to replace. We survey before treating rather than blanket-spraying.",
    common: ["Termites in older timber", "Rodents", "Bed bugs"],
  },
  {
    id: "ikeja",
    name: "Ikeja",
    zone: "lagosMainland",
    blurb:
      "Fumigation for Ikeja GRA, Allen, Opebi, Oregun and the surrounding commercial districts.",
    context:
      "Ikeja combines residential GRA housing with heavy commercial and light industrial activity. Restaurants, warehouses and offices here usually need scheduled treatment rather than one-off visits, and food-handling premises often need a regular treatment schedule.",
    common: ["Cockroaches in food premises", "Rodents in warehouses", "Termites"],
  },
  {
    id: "yaba",
    name: "Yaba",
    zone: "lagosMainland",
    blurb:
      "Fumigation for Yaba homes, student accommodation, hostels and offices.",
    context:
      "Yaba's high density of shared accommodation and student housing makes it one of the areas where bed bugs spread fastest — a single untreated room can re-infest the rest of a hostel within weeks. Where the building allows it, we treat block by block rather than room by room.",
    common: ["Bed bugs in hostels", "Cockroaches", "Rodents"],
  },
  {
    id: "surulere",
    name: "Surulere",
    zone: "lagosMainland",
    blurb:
      "Residential and commercial fumigation across Surulere, Aguda, Ojuelegba and Masha.",
    context:
      "Surulere's older, densely built housing means shared walls and shared drainage — which is why treating one flat in isolation so often fails here. Drain and soakaway treatment is usually the part that makes the difference for recurring cockroach problems.",
    common: ["Cockroaches", "Rodents", "Bed bugs"],
  },
  {
    id: "gbagada",
    name: "Gbagada",
    zone: "lagosMainland",
    blurb:
      "Fumigation and termite treatment for Gbagada, Anthony, Oworonshoki and Phase 1 & 2 estates.",
    context:
      "Gbagada's estates sit close to low-lying, waterlogged ground, so drains and soakaways are a common way in for cockroaches and rodents, and they need treating as part of any effective plan.",
    common: ["Cockroaches", "Rodents", "Termites"],
  },
];

