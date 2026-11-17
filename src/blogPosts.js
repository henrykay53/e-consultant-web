import { termiteImg, ecoImg, fumigateImg, checkListImg } from "./assets/images/index";

/* ------------------------------------------------------------------ *
 * BLOG POSTS
 *
 * Each post summarises published guidance from public-health bodies and
 * university extension programmes, rewritten for Lagos homes, and lists
 * those sources at the end. Keep it that way: no claim without a source.
 *
 * `id` is the URL slug. Never change one that is already live — Google
 * has it indexed. scripts/routePaths.mjs reads the ids from this file.
 *
 * `content` is light markdown, rendered by blogDetails.jsx:
 *   ## Heading        - bullet        1. numbered        **bold**
 * A blank line separates paragraphs and blocks.
 *
 * `image` is optional; posts without one get an icon tile from their
 * `relatedService`.
 * ------------------------------------------------------------------ */

const TEAM = {
  author: "E Consultants team",
  authorBio: "Written by the E Consultants Global Tiija team from published public-health and university guidance.",
};

// Sources, defined once and reused across posts.
const src = {
  epaBedBugDiy: { title: "Do-it-yourself Bed Bug Control", publisher: "US Environmental Protection Agency", url: "https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control" },
  epaBedBugTips: { title: "Top Ten Tips to Prevent or Control Bed Bugs", publisher: "US Environmental Protection Agency", url: "https://www.epa.gov/bedbugs/top-ten-tips-prevent-or-control-bed-bugs" },
  epaBedBugPrep: { title: "Preparing for Treatment Against Bed Bugs", publisher: "US Environmental Protection Agency", url: "https://www.epa.gov/bedbugs/preparing-treatment-against-bed-bugs" },
  epaBedBugProtect: { title: "Protecting Your Home from Bed Bugs", publisher: "US Environmental Protection Agency", url: "https://www.epa.gov/bedbugs/protecting-your-home-bed-bugs" },
  epaBedBugIpm: { title: "Controlling Bed Bugs Using Integrated Pest Management", publisher: "US Environmental Protection Agency", url: "https://www.epa.gov/bedbugs/controlling-bed-bugs-using-integrated-pest-management-ipm" },
  cdcBedBugs: { title: "About Bed Bugs", publisher: "US Centers for Disease Control and Prevention", url: "https://www.cdc.gov/bed-bugs/about/index.html" },
  whoLassa: { title: "Lassa fever fact sheet", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/lassa-fever" },
  cdcSealUp: { title: "How to Seal Up to Prevent Rodents", publisher: "US Centers for Disease Control and Prevention", url: "https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html" },
  cdcTrapUp: { title: "How to Trap Up to Remove Rodents", publisher: "US Centers for Disease Control and Prevention", url: "https://www.cdc.gov/healthy-pets/rodent-control/trap-up.html" },
  cdcRodents: { title: "Controlling Wild Rodent Infestations", publisher: "US Centers for Disease Control and Prevention", url: "https://www.cdc.gov/healthy-pets/rodent-control/index.html" },
  whoSnakebite: { title: "Snakebite envenoming fact sheet", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/snakebite-envenoming" },
  whoSnakebiteTreatment: { title: "Snakebite envenoming: treatment and rehabilitation", publisher: "World Health Organization", url: "https://www.who.int/teams/control-of-neglected-tropical-diseases/snakebite-envenoming/treatment" },
  ucTermites: { title: "Subterranean and Other Termites (Pest Notes)", publisher: "University of California Statewide IPM Program", url: "https://ipm.ucanr.edu/home-and-landscape/subterranean-and-other-termites/" },
  ucCockroaches: { title: "Cockroaches (Pest Notes)", publisher: "University of California Statewide IPM Program", url: "https://ipm.ucanr.edu/home-and-landscape/cockroaches/" },
  epaIpm: { title: "Introduction to Integrated Pest Management", publisher: "US Environmental Protection Agency", url: "https://www.epa.gov/ipm/introduction-integrated-pest-management" },
  epaFamily: { title: "Protect Your Family From Pesticide Exposure", publisher: "US Environmental Protection Agency", url: "https://www.epa.gov/system/files/documents/2023-09/Protect-Your-Family-From-Pesticide-Exposure-Fact-Sheet-12-2021.pdf" },
};

export const blogPosts = [
  /* ---------------------------- Bed bugs ---------------------------- */
  {
    id: "how-to-check-for-bed-bugs",
    title: "How to Check for Bed Bugs: A Room-by-Room Guide",
    date: "2026-11-06",
    ...TEAM,
    excerpt:
      "Bites alone don't prove you have bed bugs. Here's where to look, what you're looking for, and what to do the moment you find them.",
    tags: ["Bed Bugs", "Inspection"],
    relatedService: "bed-bug-treatment",
    takeaways: [
      "Bites aren't proof. Look for the bugs, their droppings, shed skins or eggs.",
      "Start at the mattress seams and bed frame joints, then widen out.",
      "Don't move to another room to sleep. It spreads them.",
    ],
    content: `
Itchy bites in the morning are usually the first thing people notice. But bites look much like mosquito or flea bites, and some people don't react to them at all. To know you have bed bugs, you need to find the bugs or the evidence they leave behind.

## What you're looking for

- **The bugs themselves.** Adults are flat, oval and reddish-brown, about the size of an apple seed. Young ones (nymphs) are smaller and paler.
- **Dark spots.** Small black or rust-coloured marks on sheets and mattress seams. These are droppings and digested blood.
- **Shed skins.** Pale, empty casings left behind as young bed bugs grow.
- **Eggs.** Tiny, white and about the size of a pinhead, usually tucked into seams and cracks.

## Where to look, in order

1. **Mattress seams and piping.** Use a torch and run a thin card along every seam, label and tuft.
2. **The bed frame and headboard.** Check joints, screw holes and any cracks in the wood. These are some of their favourite hiding places.
3. **Bedside furniture.** Look inside drawers, along joints and underneath.
4. **Skirting boards, sockets and wall hangings** near the bed.
5. **Sofas and chairs** where someone sleeps or sits for long periods.
6. **The rooms either side.** In flats, hostels and hotels, bed bugs move between rooms through walls and shared furniture.

## If you find them

Don't panic, and don't throw out the mattress yet. Replacing it without treating the room just gives the bugs a new home. Keep sleeping in the same bed: moving rooms carries them with you. Avoid spraying insecticide you've bought from a shop, because it scatters bed bugs deeper into furniture and into other rooms.

The good news: according to the CDC, bed bugs are not known to spread disease. They cause itching and lost sleep, and they need a planned treatment to clear properly.
    `,
    sources: [src.cdcBedBugs, src.epaBedBugDiy, src.epaBedBugTips],
  },
  {
    id: "why-shop-sprays-dont-kill-bed-bugs",
    title: "Why Shop-Bought Sprays Don't Get Rid of Bed Bugs",
    date: "2026-11-06",
    ...TEAM,
    excerpt:
      "You sprayed, they came back. It's not bad luck. It's how bed bugs live, and why a single treatment almost never works.",
    tags: ["Bed Bugs", "Treatment"],
    relatedService: "bed-bug-treatment",
    takeaways: [
      "Sprays only kill the bugs they touch, and most are hidden.",
      "Eggs survive, so a second treatment is needed after they hatch.",
      "Foggers don't reach the cracks where bed bugs live.",
    ],
    content: `
Almost everyone who calls us about bed bugs has already tried a spray. It seems to work for a few days, then the bites start again. Here's why.

## Most of the bugs aren't where you're spraying

Bed bugs spend the day packed into seams, joints, screw holes and cracks, often in places a spray never reaches. A spray kills the bugs it touches and very little else. The US Environmental Protection Agency (EPA) specifically warns that foggers ("bug bombs") shouldn't be your only method, because the mist doesn't get into the cracks where bed bugs hide.

## The eggs survive

Bed bug eggs are protected and hard to kill. Even a good treatment can leave eggs behind, which hatch over the following days. That's why professional treatment is planned as **two visits**: the second catches the young bugs that hatched after the first, before they're old enough to lay eggs of their own.

## Spraying can make it worse

When bed bugs are disturbed by a chemical they don't die from, they move. Spraying one room can push them into the next, or into the flat next door, so a one-room job becomes a whole-property one.

## What actually works

The EPA recommends integrated pest management: combining several methods rather than relying on one product. That means:

- A thorough inspection to find every place they're hiding
- Heat for what can take it, for example drying bedding and clothes on high heat for at least 30 minutes
- Targeted treatment of the bed, frame, furniture and skirting, using products registered for bed bugs
- A second treatment, then checking again to confirm they're gone

The EPA also notes that do-it-yourself treatment often fails to clear an infestation completely, and can take weeks to months. If you've already sprayed once and they're back, that's the point to call a professional.
    `,
    sources: [src.epaBedBugDiy, src.epaBedBugIpm],
  },
  {
    id: "preparing-for-bed-bug-treatment",
    title: "Preparing Your Home for Bed Bug Treatment",
    date: "2026-11-06",
    ...TEAM,
    excerpt:
      "Preparation is half the treatment. This checklist helps the treatment reach every bug, without spreading them to the rest of the house.",
    tags: ["Bed Bugs", "Checklist"],
    relatedService: "bed-bug-treatment",
    takeaways: [
      "Bag linen and clothes before you move them out of the room.",
      "Hot dryer for at least 30 minutes. Washing alone may not kill them.",
      "Clear clutter, but don't move furniture into other rooms.",
    ],
    content: `
A bed bug treatment can only work on what it can reach. A little preparation beforehand makes a big difference, and it stops you carrying bugs into rooms that are currently clear. We go through this with you on the phone before we come.

## The day before

1. **Strip the beds.** Put sheets, pillowcases and covers straight into plastic bags in the room, and tie them shut before carrying them out.
2. **Hot wash and hot dry.** Wash bedding and clothes from affected rooms, then dry them on the highest heat they can take for at least 30 minutes. The EPA notes that washing alone may not kill bed bugs. The heat of the dryer does the work.
3. **Keep clean items sealed.** Store treated laundry in fresh sealed bags until the treatment is finished, so it isn't re-infested.
4. **Clear under the beds** and empty bedside drawers, so we can reach the frame and furniture joints.
5. **Reduce clutter.** Bags, boxes and piles of clothes near the bed give bed bugs more places to hide.

## Things not to do

- **Don't move furniture or belongings into other rooms.** It spreads bed bugs.
- **Don't throw out the mattress yet.** It can usually be treated, and dragging it through the house can scatter bugs.
- **Don't spray beforehand.** It scatters them and makes them harder to find.

## Tell us before we arrive

Let us know if anyone in the home is pregnant, a baby, asthmatic or has a weakened immune system, and if you have pets or fish tanks. It affects how and when we treat.

## After treatment

Ventilate for the time we give you in writing, then carry on sleeping in your own bed. It draws any survivors onto treated surfaces. Expect a second treatment around two weeks later, and keep an eye out for any new signs in between.
    `,
    sources: [src.epaBedBugPrep, src.epaBedBugDiy],
  },
  {
    id: "keeping-bed-bugs-out-of-short-lets",
    title: "Keeping Bed Bugs Out of Your Short-Let or Guest Room",
    date: "2026-11-06",
    ...TEAM,
    excerpt:
      "Bed bugs arrive in luggage, not dirt. A few routine checks between guests protect your reviews, and your calendar.",
    tags: ["Bed Bugs", "Short-Lets", "Prevention"],
    relatedService: "bed-bug-treatment",
    takeaways: [
      "Bed bugs travel in luggage, clothing and second-hand furniture.",
      "Check mattress seams and the bed frame at every changeover.",
      "Mattress encasements make checking easier. Leave them on.",
    ],
    content: `
A clean apartment can still get bed bugs. They don't come from dirt. They arrive in suitcases, bags and second-hand furniture, which makes short-lets, serviced apartments and guest rooms particularly exposed.

## Make checking part of every changeover

When you strip the bed, take two minutes to look along the mattress seams, the headboard and the bed frame joints with a torch. You're looking for small dark spots, pale shed skins or the bugs themselves. Finding them after one guest is far easier, and cheaper, to deal with than finding them after ten.

## Make the room harder to infest

- **Fit mattress and box-spring encasements.** The EPA recommends good-quality encasements: they stop bed bugs getting into the mattress and leave fewer places to hide. Once fitted, leave them on.
- **Give luggage a home.** A luggage rack away from the bed, ideally hard-framed, keeps bags off the bed and soft furniture.
- **Cut the clutter.** Fewer cushions, throws and soft furnishings around the bed means fewer hiding places.
- **Check before you buy.** Inspect second-hand beds, sofas and headboards carefully before they come into the property.

## If a guest reports bites

Take it seriously and block the next booking if you can. Don't move the guest to another room without checking that room too, and don't spray the room yourself: it scatters bed bugs into the walls and neighbouring units. Book an inspection, and treat the room and the rooms around it.

Keep a record of when the room was treated, so you can answer guests' questions honestly if they ask.
    `,
    sources: [src.epaBedBugTips, src.epaBedBugProtect],
  },

  /* ---------------------------- Rodents ----------------------------- */
  {
    id: "rats-lassa-fever-and-your-home",
    title: "Rats, Lassa Fever and Your Home: What Every Lagos Household Should Know",
    seoTitle: "Rats and Lassa Fever: What Lagos Households Should Know",
    date: "2026-11-06",
    ...TEAM,
    excerpt:
      "Lassa fever is spread mainly by rats, and there's no vaccine. Keeping rodents out of the house is the best protection you have.",
    tags: ["Rodents", "Health", "Prevention"],
    relatedService: "rodent-removal",
    takeaways: [
      "Lassa fever spreads mainly through food and surfaces contaminated by rat urine or droppings.",
      "Seal gaps, store food in hard containers, and use snap traps, not glue boards.",
      "Never sweep dry droppings. Soak them in disinfectant first.",
    ],
    content: `
Lassa fever is endemic in Nigeria. According to the World Health Organization (WHO), the virus is carried by the multimammate rat (Mastomys), which isn't made ill by it but sheds it in its urine and droppings. People are usually infected through food or household items contaminated by rodents. There is no vaccine, so the WHO's main advice is to keep rodents out of the home.

Cases in Nigeria usually peak in the dry season, roughly December to April. That makes the end of the rains a good time to rodent-proof.

## 1. Seal up

The US Centers for Disease Control and Prevention (CDC) notes that mice can squeeze through a gap the width of a pencil. Check inside and outside for holes around pipes, cables, vents, roof eaves and under doors. Fill them with cement, wire mesh or metal sheeting; steel wool held in place with sealant works for small holes. Rats can chew through plastic, wood and foam on their own.

## 2. Remove food and shelter

- Store food, including grain and garri, in thick plastic, metal or glass containers with tight lids.
- Keep bins lidded and away from the house, and don't leave pet food out overnight.
- Clear rubbish, stacked materials and overgrown bush near the building.

## 3. Trap up

The CDC recommends snap traps over glue boards and live traps, because frightened rodents urinate more, which increases the risk to you. Place traps where you've seen droppings, keep them away from children and pets, and keep trapping for at least a week after the last catch.

## 4. Clean up safely

Never sweep or vacuum dry droppings: it throws contaminated dust into the air. Wear gloves, soak droppings, nests and dead rodents with disinfectant or a bleach solution, wait a few minutes, then wipe up and double-bag everything for the bin. Wash your hands thoroughly afterwards.

If you keep finding droppings after sealing and trapping, there's an entry point you haven't found. That's the job a professional inspection does.
    `,
    sources: [src.whoLassa, src.cdcSealUp, src.cdcTrapUp, src.cdcRodents],
  },

  /* ---------------------------- Reptiles ---------------------------- */
  {
    id: "snakes-around-the-compound",
    title: "Snakes Around the Compound: Prevention and Snakebite First Aid",
    seoTitle: "Snakes Around the Compound: Prevention and First Aid",
    date: "2026-11-06",
    ...TEAM,
    excerpt:
      "Snakes come for cover, water and rodents. Take those away and you take away the reason they visit, and know what to do if someone is bitten.",
    tags: ["Snakes", "Reptiles", "Safety"],
    relatedService: "snake-reptile-control",
    takeaways: [
      "Snakes follow rodents and cover. Control both.",
      "Never try to kill or catch a snake. Keep away and call for help.",
      "After a bite: keep still, remove rings, get to hospital. No cutting, sucking or tourniquets.",
    ],
    content: `
Most snakes that end up near a house are there for one of three things: somewhere to hide, water, or food, usually rats and mice. New estates next to cleared bush and building sites see them most often.

## Make the compound less attractive

- **Keep grass short** and clear bush back from walls and fences.
- **Move stacked materials**, such as blocks, timber, roofing sheets and rubbish, away from the house, or clear them altogether. They make perfect shelter.
- **Fix leaks and standing water** around taps, soakaways and drains.
- **Deal with rodents.** If rats are around the compound, snakes will follow them. Rodent control is snake control.
- **Close the way in.** Fit door sweeps, cover drain openings with mesh, and seal gaps around pipes where they enter the building.

## If you see a snake

Keep everyone, including children and pets, well back. Don't try to kill, catch or corner it. That's when most bites happen. If it's inside and it's safe to do so, close the door to the room and block the gap underneath, then call for help.

## If someone is bitten

The WHO's first-aid guidance is clear:

1. **Move away** from the snake and keep the person calm. Most bites do not cause immediate death.
2. **Remove rings, bracelets, anklets** and tight clothing from the bitten limb before it swells.
3. **Keep the person and the limb as still as possible**, and get them to a hospital straight away.

And just as important, **don't**:

- Cut the wound or try to suck out the venom
- Apply a tight tourniquet
- Use herbal remedies, "black stones" or other traditional treatments

These waste time and can cause serious harm. The real treatment is antivenom, given in hospital. The sooner the better.
    `,
    sources: [src.whoSnakebite, src.whoSnakebiteTreatment],
  },

  /* --------------------------- Cockroaches -------------------------- */
  {
    id: "cockroach-baits-vs-sprays",
    title: "Cockroaches: Why Baits Work Better Than Sprays",
    date: "2026-11-06",
    ...TEAM,
    excerpt:
      "Spraying kills the cockroaches you can see. Baits reach the ones you can't. Here's how to clear a kitchen properly.",
    tags: ["Cockroaches", "Kitchen", "Prevention"],
    relatedService: "cockroach-control",
    takeaways: [
      "Cleanliness and sealing gaps matter more than any product.",
      "Gel baits beat sprays: cockroaches carry them back to where they hide.",
      "Don't spray near baits. It stops cockroaches eating them.",
    ],
    content: `
If you're seeing cockroaches in daylight, there are many more you're not seeing. Most of the population lives in cracks behind cupboards, under sinks, inside appliances and in drains, and only comes out at night.

## Start with food, water and hiding places

The University of California's pest management programme is blunt about this: pesticides alone won't solve a cockroach problem. Cleanliness and blocking their way in matter most.

- Wipe up crumbs and grease, especially behind and under the cooker.
- Don't leave dishes, food or pet food out overnight.
- Fix dripping taps and leaks under sinks. Cockroaches need water more than food.
- Store food in sealed containers and keep bins lidded.
- Seal cracks around pipes, behind skirting and between cupboards and walls.

## Why baits work better than sprays

Gel and station baits are the main tool for an existing infestation, and they work better than sprays. Cockroaches eat the bait and carry it back to their hiding places, where it reaches others that never came out.

Sprays, by contrast, kill only the cockroaches they hit, and many sprays repel cockroaches, pushing them deeper into walls or into the next flat.

A few rules for baits to work:

- **Place them where cockroaches hide**, not in open view: hinges, corners, behind appliances, under sinks.
- **Don't spray near baits.** Sprays contaminate the bait and cockroaches avoid it.
- **Be patient.** Most baits act slowly. Expect numbers to drop over one to two weeks, not overnight.

## When to call someone

If numbers haven't fallen after a couple of weeks of baiting and cleaning, the source is probably in a drain, a wall void or a neighbouring unit. That needs an inspection to find.
    `,
    sources: [src.ucCockroaches, src.epaIpm],
  },

  /* ---------------------------- Termites ---------------------------- */
  {
    id: "5-signs-you-might-have-a-termite-problem",
    title: "5 Signs You Might Have a Termite Problem",
    date: "2025-08-10",
    updated: "2026-11-06",
    ...TEAM,
    excerpt:
      "Termites do their damage out of sight. These are the five signs to look for, and how to tell termites from flying ants.",
    image: termiteImg,
    tags: ["Termites", "Inspection"],
    relatedService: "termite-treatment",
    takeaways: [
      "Mud tubes are the most common sign of subterranean termites.",
      "Small pellet-like droppings point to drywood termites.",
      "A swarm alone doesn't prove your building is infested.",
    ],
    content: `
Termites eat wood from the inside, so by the time damage is visible, a colony has usually been active for some time. These are the signs to look for.

## 1. Mud tubes

Pencil-width tunnels of soil running up foundations, walls or pillars. Subterranean termites, which nest in the soil, build them to travel to wood without drying out. According to the University of California's pest management programme, these shelter tubes are the most commonly seen sign of an infestation.

## 2. Swarmers and discarded wings

Winged termites often swarm after rain, and leave piles of wings near windows and doors. A swarm doesn't always mean your building is infested, as they fly in from elsewhere. But it's a good reason to check.

## 3. Droppings (frass)

Drywood termites live inside the wood itself and push out tiny, hard, pellet-like droppings that collect in small piles below the timber. These are often the first clue they're there.

## 4. Hollow or damaged wood

Wood that sounds hollow when tapped, paint that bubbles or blisters, and timber that crumbles easily. Subterranean termites tend to eat along the grain; drywood termites cut across it in chambers.

## 5. Sticking doors and windows

Frames that suddenly stick can be a sign of hidden damage, or of moisture from termite activity.

## Termite or flying ant?

They're easily confused. Termites have a thick waist, straight antennae and wings of equal length. Flying ants have a pinched "wasp" waist, elbowed antennae and front wings longer than the back ones.

## Next step

Termite treatment depends on the species, and what works for subterranean termites won't work for drywood ones. That's why a proper inspection comes before any treatment.
    `,
    sources: [src.ucTermites],
  },

  /* ----------------------- Safety and planning ---------------------- */
  {
    id: "eco-friendly-pest-control-solutions",
    title: "Child- and Pet-Safe Pest Control: What It Actually Means",
    date: "2025-07-28",
    updated: "2026-11-06",
    ...TEAM,
    excerpt:
      "Safe pest control isn't about one magic product. It's about using less chemical, in the right places, and keeping the family away until it's safe.",
    image: ecoImg,
    tags: ["Safety", "Children & Pets", "Prevention"],
    relatedService: "detailed-fumigation",
    takeaways: [
      "Prevention first: remove food, water and shelter.",
      "Targeted baits and gels over blanket spraying.",
      "Follow re-entry times exactly, and store products out of reach.",
    ],
    content: `
"Is it safe for the children?" is the question we're asked most. The honest answer is that safety comes less from a particular product and more from how pest control is done. The approach the US Environmental Protection Agency (EPA) recommends is called integrated pest management, or IPM.

## Prevent first

IPM starts by removing what draws pests in: food, water and shelter. That means sealing gaps where pests get in, fixing leaks and standing water, storing food in sealed containers and keeping bins lidded. Every pest you keep out is one that never needs treating.

## Treat only where it's needed

When treatment is needed, IPM favours the least-exposure options first: traps, gels and baits placed where pests hide, rather than spraying every surface. Less product, in fewer places, means less for children and pets to come into contact with.

## Keep the family safe during and after treatment

- **Stay out until it's safe.** Keep people and pets away from treated areas for the re-entry time you're given, and ventilate before going back in.
- **Tell your technician** about babies, pregnancy, asthma, pets and fish tanks before treatment begins.
- **Store products out of reach.** The EPA's family-safety guidance lists roach sprays and baits alongside bleach and cleaning products as things to lock away from children.
- **Never use outdoor products indoors.**
- **Watch pet treatments too.** Flea and tick products on pets can transfer to children, so wash hands after handling pets.

## Use a professional for anything beyond baits

The EPA recommends using a trained, certified applicator for pesticide treatments. A professional should tell you what they're using, where, and when it's safe to return, in writing.
    `,
    sources: [src.epaIpm, src.epaFamily],
  },
  {
    id: "how-often-should-you-fumigate-your-home",
    title: "How Often Should You Fumigate Your Home?",
    date: "2025-07-12",
    updated: "2026-11-06",
    ...TEAM,
    excerpt:
      "There's no single right schedule. How often you need treatment depends on your property, your pests, and what's drawing them in.",
    image: fumigateImg,
    tags: ["Fumigation", "Prevention", "Planning"],
    relatedService: "detailed-fumigation",
    takeaways: [
      "Treat when there's a problem, not just because the calendar says so.",
      "Regular inspections catch problems early. Termites especially.",
      "Busy commercial kitchens and hostels usually need a scheduled programme.",
    ],
    content: `
There isn't one answer that suits every home. Spraying on a fixed schedule whether or not there's a problem isn't the approach public-health bodies recommend. The integrated pest management (IPM) approach the EPA promotes is to prevent first, inspect regularly, and treat when there's a reason to.

## Typical homes

For most houses and flats without an ongoing problem, regular checks matter more than regular fumigation. Look for droppings, mud tubes, bites and sightings, and keep up the basics: sealed food, lidded bins, no standing water, and gaps sealed. If something turns up, treat it then, and treat that pest properly.

## When more frequent treatment makes sense

- **Properties next to bush, canals or building sites**, where rodents, snakes and termites are constantly arriving
- **Restaurants, food businesses and commercial kitchens**, where a scheduled programme is often expected
- **Hostels, hotels and short-lets**, where guests keep bringing pests in, bed bugs in particular
- **Shared buildings**, where pests move between units and one treated flat can be re-infested from next door

## Termites need their own plan

Because termite damage is hidden, an inspection every year or so is worthwhile, especially for timber roofs and newer builds on filled ground. If a building has a soil barrier or bait system, it needs checking to stay effective.

## Before moving in

Moving into an empty property is the best time for a full treatment: no furniture in the way, no family to move out, and a clean start.

The right schedule comes from an inspection: what pests are present, where they're getting in, and what's attracting them.
    `,
    sources: [src.epaIpm, src.ucTermites],
  },
  {
    id: "steps-to-prepare-for-fumigation",
    title: "How to Prepare Your Home for Pest Treatment: A Checklist",
    date: "2025-08-13",
    updated: "2026-11-06",
    ...TEAM,
    excerpt:
      "A little preparation helps the treatment reach the pests and keeps your family, food and pets safe. Here's what to do before we arrive.",
    image: checkListImg,
    tags: ["Fumigation", "Checklist", "Safety"],
    relatedService: "detailed-fumigation",
    takeaways: [
      "Put food, utensils and toothbrushes away in sealed containers or cupboards.",
      "Clear access to skirting, under sinks and behind appliances.",
      "Plan where people and pets will be until the re-entry time.",
    ],
    content: `
How you prepare depends on the pest and the treatment, and we'll give you specific instructions when we book. These steps apply to most indoor treatments.

## Protect food and everyday items

1. **Put food away** in sealed containers, the fridge or closed cupboards. Throw out anything open and out of date.
2. **Store plates, cups, utensils and baby bottles** in closed cupboards or cover them.
3. **Put away toothbrushes, cosmetics and children's toys.**

## Give the treatment access

1. **Clear the floor along skirting boards** so we can reach the edges of the room.
2. **Empty the area under sinks** and clear space behind the cooker and fridge if you can.
3. **Reduce clutter** in affected rooms. Piles of boxes, bags and clothes are hiding places.

## People, pets and plants

1. **Plan where everyone will be** until the re-entry time we give you, including anyone pregnant, very young, elderly or with breathing problems.
2. **Take pets out**, and cover or remove fish tanks and switch off their air pumps.
3. **Move indoor plants** out of rooms being treated.

## After treatment

1. **Stay out for the full re-entry time**, then open windows and doors to ventilate.
2. **Wipe down kitchen counters** and food-preparation surfaces before using them.
3. **Leave treated skirting and cracks alone** for as long as we advise. Mopping or scrubbing them straight away removes the treatment.
4. **Expect to see some pests for a few days.** They often come out as the treatment takes effect.

Following the re-entry time and the instructions on any product used is the single most important safety step.
    `,
    sources: [src.epaFamily, src.epaIpm],
  },
];
