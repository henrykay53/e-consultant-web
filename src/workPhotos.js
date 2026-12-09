// Photos and video from real jobs, shown in the "Our work" gallery.
// To add a job: export a square WebP (1000px plus a 560px copy) into
// assets/images/work/, import both below and add an entry. Captions say
// what is in the photo; add a `place` (e.g. "Lekki Phase 1") only when you
// know where it was taken.
import ppeRoadside from "./assets/images/work/job-ppe-roadside.webp";
import ppeRoadsideSm from "./assets/images/work/job-ppe-roadside-560.webp";
import boundaryWall from "./assets/images/work/job-boundary-wall.webp";
import boundaryWallSm from "./assets/images/work/job-boundary-wall-560.webp";
import estateGate from "./assets/images/work/job-estate-gate.webp";
import estateGateSm from "./assets/images/work/job-estate-gate-560.webp";
import compoundGate from "./assets/images/work/job-compound-gate.webp";
import compoundGateSm from "./assets/images/work/job-compound-gate-560.webp";
import kerbFog from "./assets/images/work/job-kerb-fog.webp";
import kerbFogSm from "./assets/images/work/job-kerb-fog-560.webp";
import gardenFog from "./assets/images/work/job-garden-fog.webp";
import gardenFogSm from "./assets/images/work/job-garden-fog-560.webp";
import videoPoster from "./assets/images/work/job-video-poster.webp";

export const workVideo = {
  src: "/work-fogging.mp4",
  poster: videoPoster,
  caption: "Fogging an estate road, filmed on the job",
};

/** The first photo is the large feature tile. */
export const workPhotos = [
  {
    id: "ppe-roadside",
    src: ppeRoadside,
    small: ppeRoadsideSm,
    caption: "Full protective kit for an estate fogging round",
    alt: "E Consultants technician in a helmet, respirator, gloves and boots fogging the roadside planting outside a house in a Lagos estate",
  },
  {
    id: "boundary-wall",
    src: boundaryWall,
    small: boundaryWallSm,
    caption: "Fogging along a boundary wall",
    alt: "Technician in a respirator walking a fogging machine along the base of a boundary wall, with fog rising from the drain line",
  },
  {
    id: "estate-gate",
    src: estateGate,
    small: estateGateSm,
    caption: "Treating the gutter outside a client's gate",
    alt: "Technician fogging the gutter and kerb in front of a house gate on an interlocked estate road",
  },
  {
    id: "compound-gate",
    src: compoundGate,
    small: compoundGateSm,
    caption: "Drains and planting by the compound gate",
    alt: "Technician in a branded E Consultants overall fogging the drain and planting beside a compound gate",
  },
  {
    id: "kerb-fog",
    src: kerbFog,
    small: kerbFogSm,
    caption: "Fog working along the kerb and drains",
    alt: "Thick fog spreading along the kerb and drain in front of a row of houses while a technician moves on",
  },
  {
    id: "garden-fog",
    src: gardenFog,
    small: gardenFogSm,
    caption: "Garden beds and tree bases",
    alt: "Fog rising from garden beds and around tree bases beside a paved driveway",
  },
];
