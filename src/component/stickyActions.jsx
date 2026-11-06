import { useLocation } from "react-router-dom";
import WhatsAppButton from "./whatsappButton";
import { company } from "../siteConfig";

/**
 * Floating, pulsing WhatsApp button — the one call to action that follows
 * the visitor down every page. Hidden on the contact page, which already
 * leads with WhatsApp.
 */
const StickyActions = () => {
  const { pathname } = useLocation();

  if (pathname.replace(/\/+$/, "") === "/contact") return null;

  return (
    <div className="fixed z-40 right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] md:right-6 md:bottom-6">
      <WhatsAppButton
        source="floating"
        message={`Hello ${company.name}, I'd like to book an inspection.`}
        pulse
        tooltipSide="left"
        className="shadow-xl shadow-brand-950/30"
      />
    </div>
  );
};

export default StickyActions;
