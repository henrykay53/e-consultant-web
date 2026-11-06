import Seo from "./seo";
import PageHeader from "./pageHeader";
import Services from "./service";
import CallBand from "./callBand";
import Coverage from "./coverage";
import QuoteProcess from "./quoteProcess";
import { company } from "../siteConfig";

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Fumigation &amp; Pest Control Services in Lagos"
        description="Specialist bed bug treatment, plus termite treatment, rodent removal, snake and reptile control, cockroach control and whole-property fumigation across Lagos. Inspection first, by uniformed technicians trained in-house."
        path="/services"
      />

      <PageHeader
        eyebrow="What we treat"
        title="Every treatment starts with an inspection"
        lede={`${company.name} treats homes, estates, short-lets, offices, schools and warehouses across Lagos. Pick what you're seeing below, or call and we'll identify it for you.`}
      />

      <Services showHeading={false} />

      <CallBand
        heading="Describe it and we'll name it"
        body="Most people can't tell a termite from a flying ant, and they shouldn't have to. Tell us what you've seen and we'll identify it on the phone."
        source="band-services-page"
      />

      <QuoteProcess />
      <Coverage />
    </>
  );
}
