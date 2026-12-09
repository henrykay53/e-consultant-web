import Seo from "./seo";
import Hero from "./hero";
import TrustBadges from "./trustBadges";
import Services from "./service";
import CallBand from "./callBand";
import WhyChoose from "./whyChooseUs";
import Coverage from "./coverage";
import ClosingCta from "./closingCta";
import QuoteProcess from "./quoteProcess";
import WorkGallery from "./workGallery";
import { company } from "../siteConfig";

const Home = () => (
  <>
    <Seo
      title={null}
      description="Bed bug treatment from ₦250,000 and general fumigation from ₦100,000 across Lagos. Inspection first, final price agreed before work. Call or WhatsApp us."
      path="/"
    />

    <Hero />
    <TrustBadges />
    {/* Proof before pitch: real jobs straight after the credentials. */}
    <WorkGallery tone="bone" />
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
