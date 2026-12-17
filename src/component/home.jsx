import Seo from "./seo";
import Hero from "./hero";
import TrustBadges from "./trustBadges";
import Services from "./service";
import WhyChoose from "./whyChooseUs";
import Coverage from "./coverage";
import ClosingCta from "./closingCta";
import QuoteProcess from "./quoteProcess";
import WorkGallery from "./workGallery";

const Home = () => (
  <>
    <Seo
      title={null}
      description="Pest control in Lagos: bed bug treatment, general fumigation and termite control for homes and businesses. Call or WhatsApp us for a quote."
      path="/"
    />

    <Hero />
    <TrustBadges />
    {/* Proof before pitch: real jobs straight after the credentials. */}
    <WorkGallery tone="bone" />
    <Services />
    <QuoteProcess />
    <Coverage />
    <WhyChoose />
    <ClosingCta />
  </>
);

export default Home;
