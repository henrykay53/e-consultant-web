import { Link } from "react-router-dom";
import { ShieldCheck, BadgeCheck, Award, EyeOff, ArrowDown } from "lucide-react";
import { professionalImg, professionalSmallImg } from "../assets/images";
import thumbRoadside from "../assets/images/work/job-ppe-roadside-96.webp";
import thumbWall from "../assets/images/work/job-boundary-wall-96.webp";
import thumbGate from "../assets/images/work/job-compound-gate-96.webp";
import { company, yearsOperating } from "../siteConfig";
import CallButton from "./callButton";
import WhatsAppButton from "./whatsappButton";
import LiveStatus from "./liveStatus";

const WA_MESSAGE = `Hello ${company.name}, I need fumigation. Here's my location:`;

const proofPoints = [
  { icon: BadgeCheck, label: `${yearsOperating} years in operation` },
  { icon: ShieldCheck, label: "EHORECON registered" },
  { icon: EyeOff, label: "Discreet, uniformed team" },
  { icon: Award, label: "PECAN member" },
];

const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-b from-bone-200 via-bone to-bone bugs-light">
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-14">
        <div>
          {/* The pill is the first line of the <h1>, so the page's main
              heading states what we do and where, for search engines and
              screen readers, ahead of the headline itself. */}
          <h1 className="text-[2.6rem] leading-[1.03] sm:text-6xl lg:text-[4.1rem] font-bold text-ink">
            <span className="inline-flex items-center gap-2 eyebrow font-sans leading-normal text-brand-700 bg-brand-100 border border-brand-200 rounded-full px-3.5 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-600" aria-hidden="true" />
              Pest control &amp; fumigation in Lagos
            </span>
            <span className="sr-only">: </span>
            <span className="block">
              Pests gone.
              <br />
              <span className="text-brand-600">Quietly and properly.</span>
            </span>
          </h1>

          <p className="mt-6 text-lg text-ink-soft max-w-xl leading-relaxed">
            Specialist bed bug treatment from ₦250,000 and general
            fumigation from ₦100,000, for homes, estates, short-lets and businesses across
            Lagos Island and the Mainland. Every job is done by our own
            uniformed technicians, trained in-house.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <WhatsAppButton source="hero" message={WA_MESSAGE} />
            <CallButton source="hero" />
          </div>

          <div className="mt-5">
            <LiveStatus />
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3 max-w-lg">
            {proofPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm font-medium text-ink-soft">
                <Icon size={17} className="text-brass-500 shrink-0" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-950/25 border-4 border-white">
            <img
              src={professionalImg}
              srcSet={`${professionalSmallImg} 640w, ${professionalImg} 825w`}
              sizes="(min-width: 1024px) 560px, 100vw"
              alt="E Consultants technician in protective equipment treating a property in Lagos"
              width="900"
              height="1100"
              className="w-full h-[380px] sm:h-[460px] lg:h-[520px] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/90 via-brand-950/55 to-transparent p-5 pt-16">
              <p className="text-white/95 text-sm font-medium">
                Uniformed technicians, trained in-house.
              </p>
            </div>
          </div>

          {/* Jump to the real-job gallery: proof, one tap away. */}
          <a
            href="#our-work"
            className="group absolute -top-5 -right-2 sm:-right-5 flex items-center gap-3 rounded-2xl bg-white border border-bone-300 shadow-xl pl-2.5 pr-4 py-2.5 hover:border-brand-300 transition-colors"
          >
            <span className="flex -space-x-3" aria-hidden="true">
              {[thumbRoadside, thumbWall, thumbGate].map((t) => (
                <img key={t} src={t} alt="" width="40" height="40" className="w-10 h-10 rounded-full object-cover border-2 border-white" />
              ))}
            </span>
            <span className="text-sm font-bold text-ink leading-tight">
              See recent jobs
              <span className="flex items-center gap-1 text-xs font-semibold text-brand-700">
                Real photos <ArrowDown size={12} className="group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
              </span>
            </span>
          </a>

          {/* Registration seal — the brass reads as certification, not decoration. */}
          <div className="absolute -bottom-5 -left-3 sm:-left-6 bg-white rounded-2xl shadow-xl border border-bone-300 px-5 py-4 max-w-[15rem]">
            <p className="flex items-center gap-2 text-sm font-bold text-ink leading-snug">
              <ShieldCheck size={16} className="text-brass-600 shrink-0" aria-hidden="true" />
              Registered with EHORECON
            </p>
            <p className="text-xs text-ink-muted mt-1">
              Member of the Pest Control Association of Nigeria (PECAN).
            </p>
          </div>
        </div>
      </div>

      <p className="mt-14 lg:mt-16 text-center text-sm text-ink-muted">
        Getting bitten at night?{" "}
        <Link
          to="/services#bed-bug-treatment"
          className="font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-600"
        >
          See how we treat bed bugs
        </Link>
        <span className="mx-2" aria-hidden="true">·</span>
        Not sure what you&apos;re dealing with?{" "}
        <Link
          to="/services"
          className="font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-600"
        >
          Match your problem to a treatment
        </Link>
      </p>
    </div>
  </section>
);

export default Hero;
