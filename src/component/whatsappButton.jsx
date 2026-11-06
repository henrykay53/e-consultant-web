import { FaWhatsapp } from "react-icons/fa";
import RoundAction from "./roundAction";
import { company, waHref } from "../siteConfig";
import { trackWhatsApp } from "../helper";

/**
 * Round WhatsApp button, the site's primary action. Drawn in the brand
 * palette rather than WhatsApp green so it sits with the rest of the
 * design; the logo alone makes it recognisable.
 */
const variants = {
  primary: { colors: "bg-brand-600 text-white hover:bg-brand-800 shadow-lg shadow-brand-900/25", pulse: "bg-brand-600/50" },
  onDark: { colors: "bg-brass-300 text-brand-950 hover:bg-brass-100 shadow-lg shadow-black/25", pulse: "bg-brass-300/60" },
};

const WhatsAppButton = ({
  source,
  message = `Hello ${company.name}, I'd like to ask about fumigation.`,
  variant = "primary",
  size = "lg",
  pulse = false,
  tooltipSide,
  className = "",
}) => (
  <RoundAction
    href={waHref(message)}
    external
    onClick={() => trackWhatsApp(source)}
    label="Message us on WhatsApp (opens in a new tab)"
    tooltip="WhatsApp us"
    colors={variants[variant].colors}
    pulseColor={variants[variant].pulse}
    pulse={pulse}
    size={size}
    tooltipSide={tooltipSide}
    className={className}
    icon={FaWhatsapp}
    iconBoost={4}
  />
);

export default WhatsAppButton;
