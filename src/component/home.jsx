import Seo from "./seo";
import Hero from "./hero";
import TrustBadges from "./trustBadges";
import Services from "./service";
import CallBand from "./callBand";
import WhyChoose from "./whyChooseUs";
import Coverage from "./coverage";
import ClosingCta from "./closingCta";
import QuoteProcess from "./quoteProcess";
import { company } from "../siteConfig";

const Home = () => (
  <>
    <Seo
      title={null}
      description={`Specialist bed bug treatment and pest control across Lagos Island and Mainland. Bed bugs, termites, rodents, snakes and cockroaches cleared discreetly. Inspection first, then a quote you agree.`}
      path="/"
    />

    <Hero />
    <TrustBadges />
    <Services />

    {/* Conversion band #1 — placed straight after services, the point at
        which most visitors have identified their problem. */}
    <CallBand
      heading="Not sure which treatment you need?"
      body="Describe what you're seeing. We'll tell you what it is, and what it takes to clear it."
      source="band-after-services"
      message={`Hello ${company.name}, I'm not sure which treatment I need. Here's what I'm seeing:`}
    />

    <QuoteProcess tone="white" />
    <WhyChoose />
    <Coverage />
    <ClosingCta />
  </>
);

export default Home;
