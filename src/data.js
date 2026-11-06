/* ------------------------------------------------------------------ *
 * SERVICES
 * Each service gets enough real content to stand as its own landing
 * page. Thin pages with one sentence cannot rank for anything.
 *
 * Order matters: it is the order cards appear in. Bed bugs are the
 * flagship (`featured: true`) and also get the optional `highlights`,
 * `protocol`, `prep` and `audiences` fields, which the service page
 * renders when present.
 * ------------------------------------------------------------------ */

export const services = [
  {
    id: "bed-bug-treatment",
    signsHeading: "How to tell you have bed bugs",
    icon: "bedBug",
    featured: true,
    title: "Bed Bug Treatment",
    short: "A two-treatment programme that covers the whole room, timed to the hatch cycle and checked before we sign off.",
    details:
      "Bed bug treatment is the work we are best known for. Bed bugs hide in seams, joints and cracks, not just mattresses, and their eggs survive a single spray. So we treat the whole room system — frame, furniture, skirting and soft furnishings — twice, then come back to confirm they're gone.",
    metaTitle: "Bed Bug Treatment in Lagos | Specialist Two-Visit Protocol",
    metaDescription:
      "Specialist bed bug treatment for Lagos homes, short-lets, hotels and hostels. Room-by-room inspection, two treatments timed to the hatch cycle and a final check. Call to book an inspection.",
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
    id: "termite-treatment",
    signsHeading: "Signs of termites",
    icon: "termite",
    title: "Termite Treatment",
    short: "Common in new Lekki and Ajah builds, where untreated fill soil brings them in with the foundation.",
    details:
      "Thorough termite inspection, then soil treatment or baiting matched to the species. We protect the structure before the damage becomes a building bill.",
    metaTitle: "Termite Treatment & Control in Lagos | Soil Treatment & Baiting",
    metaDescription:
      "Termite treatment in Lagos. Inspection, soil barrier treatment, baiting systems and pre-construction anti-termite treatment. Book an inspection.",
    signs: [
      "Mud tubes running up foundations, walls or pillars",
      "Winged swarmers or discarded wings near windows after rain",
      "Wood that sounds hollow when tapped, or paint that bubbles unexpectedly",
      "Doors and windows that suddenly stick in their frames",
      "Frass — small pellet-like droppings near skirting or ceilings",
    ],
    includes: [
      "Structural inspection of foundations, roof timbers, door frames and furniture",
      "Identification of species (subterranean vs drywood changes the treatment entirely)",
      "Soil barrier treatment or in-ground baiting stations",
      "Direct injection into infested timbers where required",
      "Written report and scheduled re-inspection",
    ],
    faqs: [
      {
        q: "How quickly do termites cause real damage?",
        a: "Termites eat steadily and out of sight, so by the time damage is visible a colony has usually been active for a long time. Catching them early saves far more than it costs.",
      },
      {
        q: "Can you treat a building that is still under construction?",
        a: "Yes — pre-construction soil treatment is far easier than treating an infestation later, and we recommend it for any new build in Lagos.",
      },
    ],
  },
  {
    id: "rodent-removal",
    signsHeading: "Signs of rats and mice",
    icon: "rodent",
    title: "Rodent Removal",
    short: "Trapping alone rarely solves it. We seal the entry points so they can't simply come back.",
    details:
      "Removal, proofing and hygiene advice to stop them coming back. Trapping alone rarely solves a rodent problem; sealing the entry points does.",
    metaTitle: "Rodent & Rat Control in Lagos | Removal and Proofing",
    metaDescription:
      "Rat and rodent control for Lagos homes and businesses. Trapping, secure baiting, entry-point proofing and sanitation advice. Book an inspection.",
    signs: [
      "Droppings along walls, in cupboards or behind the cooker",
      "Gnaw marks on food packaging, cables, pipes or door edges",
      "Scratching or scurrying in the ceiling at night",
      "Grease marks along skirting boards where rodents run the same route",
      "A persistent ammonia-like smell",
    ],
    includes: [
      "Inspection to map runs, harbourage and every entry point",
      "Tamper-resistant bait stations, or snap traps where children and pets are present",
      "Proofing — sealing gaps around pipes, vents, roof eaves and door thresholds",
      "Removal of carcasses and deodorising",
      "Sanitation and food-storage advice to remove the reason they came",
    ],
    faqs: [
      {
        topic: "safety",
        q: "Is baiting safe with children and pets in the house?",
        a: "We use lockable tamper-resistant stations, and in homes with small children we will often recommend trapping instead. We will always tell you exactly what has been placed and where.",
      },
      {
        q: "Why do they keep coming back?",
        a: "Almost always because the entry point was never sealed. Proofing is the part of the job that actually ends the problem.",
      },
    ],
  },
  {
    id: "snake-reptile-control",
    signsHeading: "Signs snakes or reptiles are visiting",
    icon: "reptile",
    title: "Snake & Reptile Control",
    short: "Snakes and lizards come for cover and food. We take away both and close the way in.",
    details:
      "Snakes and other reptiles come into a compound for cover, water and food — usually rodents. We find what is drawing them in, treat the perimeter, and seal the gaps they use to get inside.",
    metaTitle: "Snake & Reptile Control in Lagos | Compound Treatment & Proofing",
    metaDescription:
      "Snake and reptile control for Lagos homes, estates and businesses. Compound inspection, perimeter treatment, entry-point proofing and rodent control. Call to book an inspection.",
    signs: [
      "Snakes seen in the compound, garden, drains or soakaway",
      "Shed snake skins near walls, bushes, stored materials or the roof",
      "Lizards or geckos indoors in large numbers",
      "Rodent activity nearby — the main food source that draws snakes in",
      "Overgrown bush, cleared land or a building site next to the property",
    ],
    includes: [
      "Compound inspection: drains, soakaways, bushes, stored materials, roof and door gaps",
      "Perimeter treatment with reptile repellent around the building and compound",
      "Sealing entry points: gaps under doors, around pipes and in drain covers",
      "Rodent control where rodents are drawing reptiles in",
      "Written advice on clearing the cover and water that attract them",
    ],
    faqs: [
      {
        q: "There's a snake in the house right now. What should I do?",
        a: "Keep everyone, including pets, well away from it. Don't try to kill or corner it. If it's safe, close the door to that room and put a towel along the gap, then call us.",
      },
      {
        q: "Will repellent keep them away for good?",
        a: "Repellent helps, but the lasting fix is removing what draws them in — cover, water and rodents — and closing the way inside. That's why we inspect the whole compound first.",
      },
    ],
  },
  {
    id: "cockroach-control",
    signsHeading: "Signs of a cockroach problem",
    icon: "general",
    title: "Cockroach Control",
    short: "The one that embarrasses you in front of guests. Cleared discreetly, kitchen and drains included.",
    details:
      "Thorough inspection, targeted gel baiting and residual spraying, a follow-up visit, and prevention advice. Options suited to homes with children and pets.",
    metaTitle: "Cockroach Control in Lagos | Gel Baiting & Drain Treatment",
    metaDescription:
      "Professional cockroach control for Lagos homes, restaurants and offices. Gel baiting, residual and drain treatment, with a follow-up visit. Call to book an inspection today.",
    signs: [
      "Droppings that look like coarse black pepper along skirting boards and inside cupboards",
      "A musty, oily smell in the kitchen that does not clear with cleaning",
      "Shed skins or egg cases (oothecae) behind appliances",
      "Sightings during the day — usually a sign the population is already large",
    ],
    includes: [
      "Full inspection of kitchen, bathrooms, drains and service ducts",
      "Gel bait applied to harbourage points rather than blanket spraying",
      "Residual barrier treatment at entry points",
      "Drain and waste-area treatment where cockroaches breed",
      "Follow-up visit within 14 days",
    ],
    faqs: [
      {
        topic: "leave",
        q: "Do I need to leave the house?",
        a: "For gel baiting, no. For a full residual spray we ask you to stay out for 2–4 hours and ventilate before re-entry.",
      },
      {
        q: "Why do they come back after I spray myself?",
        a: "Supermarket sprays kill what you can see and scatter the rest deeper into the building. Gel bait is carried back to the harbourage and reaches the ones you never see.",
      },
    ],
  },
  {
    id: "detailed-fumigation",
    signsHeading: "When a full fumigation makes sense",
    icon: "fumigation",
    title: "Detailed Fumigation",
    short: "Whole-property treatment before you move in, after a build, or on a schedule for commercial premises.",
    details:
      "Whole-property treatment for the common household pests in one visit, with clear safety steps for people, pets and plants. A good choice before moving in, after a build, or on a schedule for commercial premises.",
    metaTitle: "Home & Office Fumigation in Lagos | Whole-Property Treatment",
    metaDescription:
      "Detailed fumigation for Lagos homes, offices, schools and warehouses. Whole-property treatment with clear re-entry guidance in writing.",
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
    id: "cleaning",
    signsHeading: "When to book a post-treatment clean",
    icon: "cleaning",
    title: "Post-Treatment Cleaning",
    protocol: [
      ["Call us", "Tell us the property, its size and what's been treated, and we book a time."],
      ["Walk-through", "We look at the property first, so the clean covers what actually needs doing."],
      ["Quote sent and agreed", "Only after the walk-through do we send your quote. Nothing starts until you've agreed it."],
      ["Deep clean", "Residue, droppings and dead insects cleared, and kitchens, bathrooms and bin areas cleaned and sanitised."],
      ["Prevention advice", "What to change in storage and waste habits so pests have less reason to come back."],
    ],
    short: "Fumigation removes the pests. Cleaning removes what attracted them in the first place.",
    details:
      "Fumigation removes the pests; cleaning removes what attracted them. Deep cleaning and sanitisation for homes and offices, including homes with pets.",
    metaTitle: "Deep Cleaning & Sanitisation Services in Lagos",
    metaDescription:
      "Post-fumigation deep cleaning and sanitisation for Lagos homes and offices. Removes residue, droppings and the food sources that attract pests back.",
    signs: [
      "A property has just been fumigated and needs residue and droppings cleared",
      "A move-in or move-out clean is needed",
      "Kitchen grease build-up is feeding a recurring cockroach problem",
      "An office or clinic needs routine sanitisation",
    ],
    includes: [
      "Removal of dead insects, droppings and treatment residue",
      "Deep clean of kitchen surfaces, cupboards and behind appliances",
      "Sanitisation of bathrooms and high-touch surfaces",
      "Waste-area and bin-store cleaning",
      "Advice on the storage and waste habits that cause repeat infestations",
    ],
    faqs: [
      {
        q: "Should cleaning happen before or after fumigation?",
        a: "After. Cleaning first removes the residue we need to leave behind, and deep cleaning before treatment can drive pests deeper into the structure.",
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

