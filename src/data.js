/* ------------------------------------------------------------------ *
 * SERVICES
 * We offer three services, all shown on the one /services page. Each
 * `id` doubles as the anchor of its section there (/services#<id>).
 *
 * No prices on the site: every job is priced after an inspection, and
 * we'd rather people call than be put off by a figure.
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
    eyebrow: "Our specialist service",
    title: "Bed Bug Treatment",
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
    eyebrow: "Whole-property treatment",
    title: "General Fumigation",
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
  {
    id: "termite-control",
    signsHeading: "Signs of termites",
    icon: "termite",
    eyebrow: "Protect the structure",
    title: "Termite Control",
    short: "We find the colony's way in, treat the soil and timber it's attacking, and protect the building against it coming back.",
    details:
      "Termites eat timber from the inside, so by the time you see damage the colony has usually been at work for months. We trace the mud tubes back to where they enter, treat the soil and infested wood, and put a barrier around the structure so it isn't simply re-invaded.",
    metaTitle: "Termite Control in Lagos",
    metaDescription:
      "Termite control in Lagos for homes, estates and commercial buildings: full inspection, soil and timber treatment, and a barrier around the structure.",
    signs: [
      "Thin mud tubes running up walls, foundations or door frames",
      "Wood that sounds hollow when tapped, or crumbles under a screwdriver",
      "Piles of discarded wings near windows and doors, often after rain",
      "Doors and windows that suddenly stick, or skirting that bubbles and sags",
      "Fine, sawdust-like droppings below wooden fittings",
    ],
    includes: [
      "Inspection of the structure, roof timbers, door frames, fittings and compound",
      "Soil treatment around the foundation to stop termites getting in",
      "Direct treatment of infested timber and furniture",
      "Written findings and advice on moisture and wood that draw termites",
    ],
    protocol: [
      ["Call us", "Tell us what you've seen and where: mud tubes, damaged wood or swarming wings. We book a time to come out."],
      ["Full inspection", "We trace the activity back to where the termites are getting in and check how far the damage goes."],
      ["Quote sent and agreed", "We confirm your price after the inspection. Nothing starts until you've agreed it."],
      ["Soil treatment", "A treated barrier in the soil around the foundation, so the colony can't keep coming in."],
      ["Timber treatment", "Infested frames, fittings and furniture are treated directly where the termites are feeding."],
      ["Aftercare advice", "We show you what to fix — leaks, damp, wood touching soil — so termites have less reason to return."],
    ],
    faqs: [
      {
        q: "Can termites come back after treatment?",
        a: "A soil barrier around the building is what stops them coming back, which is why we treat the soil as well as the wood. Fixing leaks and damp, and keeping timber off the ground, also helps.",
      },
      {
        q: "Do you treat sites before building?",
        a: "Yes. Ask us about treating the soil before the foundation goes in; it's the easiest time to protect a new building.",
      },
    ],
  },
];

export const locationLabels = {
  lagosIsland: "Lagos Island",
  lagosMainland: "Lagos Mainland",
};

/* ------------------------------------------------------------------ *
 * SERVICE AREAS
 * All shown on the one /areas page; each `id` is the anchor of its
 * section there (/areas#<id>).
 * ------------------------------------------------------------------ */

export const serviceAreas = [
  {
    id: "lekki",
    name: "Lekki",
    zone: "lagosIsland",
    covers: "Phase 1 · Phase 2 · Chevron · Agungi · Osapa London",
    blurb:
      "Fumigation and pest control across Lekki Phase 1, Phase 2, Chevron, Agungi, Osapa London and the Lekki–Epe corridor.",
    context:
      "Lekki's mix of new-build estates and reclaimed low-lying land means a high water table, so drains and soakaways are a common way in for pests and get attention as part of any serious treatment.",
  },
  {
    id: "ajah",
    name: "Ajah",
    zone: "lagosIsland",
    covers: "Sangotedo · Badore · Addo · our home base",
    blurb:
      "Fumigation and pest control across Ajah, Sangotedo, Badore, Addo and the surrounding estates, where our office is based.",
    context:
      "Our office is at Renaissance Place in Good Homes Estate, so Ajah is the area we reach fastest. Rapid development here means a lot of properties sit next to cleared bush or active building sites, which pushes pests toward occupied homes and makes treating the compound and perimeter as important as indoor work.",
  },
  {
    id: "victoria-island",
    name: "Victoria Island",
    zone: "lagosIsland",
    covers: "Offices · apartments · hotels",
    blurb:
      "Discreet commercial and residential fumigation for Victoria Island offices, apartments and hospitality.",
    context:
      "VI is dense, commercial and largely high-rise, so the work here is mostly scheduled out-of-hours treatment for offices, restaurants and serviced apartments. Shared service ducts and refuse areas mean a single untreated unit can re-infest a whole floor — treating the whole building together often matters more than treating one unit well.",
  },
  {
    id: "ikoyi",
    name: "Ikoyi",
    zone: "lagosIsland",
    covers: "Homes · apartments · estates",
    blurb:
      "Residential fumigation and bed bug treatment for Ikoyi homes, apartments and estates.",
    context:
      "Ikoyi's older housing stock and mature tree cover give pests plenty of places to hide, from roof spaces to gardens. We survey before treating rather than blanket-spraying.",
  },
  {
    id: "ikeja",
    name: "Ikeja",
    zone: "lagosMainland",
    covers: "GRA · Allen · Opebi · Oregun",
    blurb:
      "Fumigation for Ikeja GRA, Allen, Opebi, Oregun and the surrounding commercial districts.",
    context:
      "Ikeja combines residential GRA housing with heavy commercial and light industrial activity. Restaurants, warehouses and offices here usually need scheduled treatment rather than one-off visits, and food-handling premises often need a regular treatment schedule.",
  },
  {
    id: "yaba",
    name: "Yaba",
    zone: "lagosMainland",
    covers: "Homes · hostels · student housing · offices",
    blurb:
      "Fumigation for Yaba homes, student accommodation, hostels and offices.",
    context:
      "Yaba's high density of shared accommodation and student housing makes it one of the areas where bed bugs spread fastest — a single untreated room can re-infest the rest of a hostel within weeks. Where the building allows it, we treat block by block rather than room by room.",
  },
  {
    id: "surulere",
    name: "Surulere",
    zone: "lagosMainland",
    covers: "Aguda · Ojuelegba · Masha",
    blurb:
      "Residential and commercial fumigation across Surulere, Aguda, Ojuelegba and Masha.",
    context:
      "Surulere's older, densely built housing means shared walls and shared drainage — which is why treating one flat in isolation so often fails here. Drain and soakaway treatment is usually the part that makes the difference for recurring cockroach problems.",
  },
  {
    id: "gbagada",
    name: "Gbagada",
    zone: "lagosMainland",
    covers: "Anthony · Oworonshoki · Phase 1 & 2",
    blurb:
      "Fumigation and bed bug treatment for Gbagada, Anthony, Oworonshoki and Phase 1 & 2 estates.",
    context:
      "Gbagada's estates sit close to low-lying, waterlogged ground, so drains and soakaways are a common way in for cockroaches and rodents, and they need treating as part of any effective plan.",
  },
];

