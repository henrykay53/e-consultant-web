import { useParams, Navigate } from "react-router-dom";
import { serviceAreas } from "../data";

/**
 * Area pages were merged into /areas. Old links land on the matching
 * section there; anything unknown lands at the top.
 * (Static hosting redirects these too — see public/_redirects.)
 */
export default function AreaDetail() {
  const { id } = useParams();
  const hash = serviceAreas.some((a) => a.id === id) ? `#${id}` : "";
  return <Navigate to={`/areas${hash}`} replace />;
}
