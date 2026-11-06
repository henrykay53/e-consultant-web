import { Phone } from "lucide-react";
import RoundAction from "./roundAction";
import { company, telHref } from "../siteConfig";
import { trackCall } from "../helper";

/**
 * Round call button, the quieter partner to WhatsApp: outlined, never
 * pulses. Used only where someone is ready to talk — hero, service and
 * area headers, the contact page, call bands and the header. The number
 * isn't printed on the page; it's in the aria-label and the hover tooltip.
 */
const variants = {
  primary: "bg-white text-brand-700 ring-1 ring-brand-200 hover:ring-brand-600 hover:bg-brand-50 shadow-sm",
  onDark: "bg-white/10 text-white ring-1 ring-white/35 hover:bg-white hover:text-brand-700",
};

const CallButton = ({ source, variant = "primary", size = "lg", className = "" }) => (
  <RoundAction
    href={telHref}
    onClick={() => trackCall(source)}
    label={`Call us on ${company.phoneDisplay}`}
    tooltip={<>Call <span className="tabular">{company.phoneDisplay}</span></>}
    colors={variants[variant]}
    size={size}
    className={className}
    icon={Phone}
  />
);

export default CallButton;
