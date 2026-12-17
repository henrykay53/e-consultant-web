import { useParams, Navigate } from "react-router-dom";
import { services } from "../data";

/**
 * Service detail pages were merged into /services. Old links land on the
 * matching section there; anything unknown lands at the top.
 * (Static hosting redirects these too — see public/_redirects.)
 */
const legacy = { disinfestation: "bed-bug-treatment", "detailed-fumigation": "general-fumigation", "termite-treatment": "termite-control" };

export default function ServiceDetail() {
  const { id } = useParams();
  const target = legacy[id] || id;
  const hash = services.some((s) => s.id === target) ? `#${target}` : "";
  return <Navigate to={`/services${hash}`} replace />;
}
