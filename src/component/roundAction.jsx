/**
 * Shared shell for the round, icon-only action buttons (call and WhatsApp)
 * so they always match: same sizes, press effect, optional pulse ring, and
 * a tooltip that appears on mouse hover or keyboard focus. Touch screens
 * skip the tooltip; screen readers get `label` as the accessible name.
 * `icon` is any icon component that takes a `size` prop.
 */
const sizes = {
  lg: { button: "h-14 w-14", icon: 22 },
  md: { button: "h-12 w-12", icon: 19 },
  sm: { button: "h-8 w-8", icon: 14 },
};

const RoundAction = ({
  href,
  label,
  tooltip,
  onClick,
  colors,
  pulseColor,
  pulse = false,
  size = "lg",
  external = false,
  className = "",
  icon: Icon,
  iconBoost = 0,
  tooltipSide = "bottom",
}) => (
  <a
    href={href}
    onClick={onClick}
    aria-label={label}
    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    className={`group/round relative inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 active:scale-90 motion-reduce:transition-none ${colors} ${sizes[size].button} ${className}`}
  >
    {pulse && (
      <span
        aria-hidden="true"
        className={`round-pulse pointer-events-none absolute inset-0 rounded-full ${pulseColor}`}
      />
    )}
    <Icon size={sizes[size].icon + iconBoost} className="relative" aria-hidden="true" />
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 hidden whitespace-nowrap ${
        tooltipSide === "left"
          ? "right-full top-1/2 mr-3 -translate-y-1/2"
          : "left-1/2 top-full mt-2 -translate-x-1/2"
      } rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white shadow-lg group-focus-visible/round:block pointer-fine:group-hover/round:block`}
    >
      {tooltip}
    </span>
  </a>
);

export default RoundAction;
