import { Phone, Mail, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { company, telHref, mailHref, waHref } from "../siteConfig";
import { trackCall, trackEmail, trackWhatsApp } from "../helper";

/**
 * The three ways people actually reach us: WhatsApp, a call, or email.
 * Each card shows the number or address itself, so it can be tapped on a
 * phone or copied down on a laptop. Replaces the old enquiry forms.
 *
 * layout: "row" (three across from md) or "stack" (one per line, for
 * narrow columns). `onDark` for use on the maroon sections.
 */
const ContactOptions = ({
  source,
  message = `Hello ${company.name}, I'd like to book an inspection.`,
  layout = "row",
  onDark = false,
  className = "",
}) => {
  const options = [
    {
      key: "whatsapp",
      href: waHref(message),
      external: true,
      onClick: () => trackWhatsApp(source),
      icon: FaWhatsapp,
      label: "WhatsApp",
      value: company.phoneDisplay,
      hint: "Send photos of the problem",
      primary: true,
    },
    {
      key: "call",
      href: telHref,
      onClick: () => trackCall(source),
      icon: Phone,
      label: "Call",
      value: company.phoneDisplay,
      hint: "Fastest way to book",
    },
    {
      key: "email",
      href: mailHref,
      onClick: () => trackEmail(source),
      icon: Mail,
      label: "Email",
      value: company.email.split("@").reduce((first, rest) => (
        <>{first}@<wbr />{rest}</>
      )),
      hint: "For quotes and paperwork",
    },
  ];

  const card = (primary) =>
    primary
      ? onDark
        ? "bg-brass-300 text-brand-950 hover:bg-brass-100"
        : "bg-brand-700 text-white hover:bg-brand-800"
      : onDark
        ? "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15"
        : "bg-white text-ink ring-1 ring-bone-300 hover:ring-brand-300";

  return (
    <ul
      className={`grid gap-3 ${layout === "row" ? "md:grid-cols-3" : ""} ${className}`}
    >
      {options.map(({ key, href, external, onClick, icon: Icon, label, value, hint, primary }) => (
        <li key={key} className="min-w-0">
          <a
            href={href}
            onClick={onClick}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`group flex h-full items-center gap-4 rounded-2xl p-5 shadow-sm transition-colors ${card(primary)}`}
          >
            <span
              className={`inline-flex w-12 h-12 shrink-0 items-center justify-center rounded-full ${
                primary ? (onDark ? "bg-brand-900/10" : "bg-white/15") : onDark ? "bg-white/10" : "bg-brand-50 text-brand-700"
              }`}
            >
              <Icon size={key === "whatsapp" ? 24 : 21} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-bold leading-tight">{label}</span>
              <span className={`block font-semibold tabular [overflow-wrap:anywhere] ${key === "email" ? "text-sm" : ""}`}>
                {value}
              </span>
              <span className={`block text-xs mt-0.5 ${primary ? "opacity-80" : onDark ? "text-white/65" : "text-ink-muted"}`}>
                {hint}
              </span>
            </span>
            <ArrowUpRight size={18} className="shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
            {external && <span className="sr-only">(opens in a new tab)</span>}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default ContactOptions;
