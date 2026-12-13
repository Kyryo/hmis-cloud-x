/**
 * Stock media for the marketing home page, hosted by Pexels (free licence,
 * attribution not required). Replace with self-hosted assets before launch so
 * the page does not depend on a third-party CDN.
 */
function pexelsPhoto(id: number, width = 1600) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

export const LANDING_HERO_VIDEO = {
  src: "https://videos.pexels.com/video-files/5453376/5453376-hd_1280_720_25fps.mp4",
  poster:
    "https://images.pexels.com/videos/5453376/pexels-photo-5453376.jpeg?auto=compress&cs=tinysrgb&w=1600",
} as const;

export const LANDING_PHOTOS = {
  careDocumentation: {
    src: pexelsPhoto(5327868),
    alt: "A clinician in scrubs and a colleague reviewing patient notes on a laptop",
  },
  pharmacyReview: {
    src: pexelsPhoto(6129154),
    alt: "A doctor and a nurse reviewing a medical chart together",
  },
  billingReview: {
    src: pexelsPhoto(6129204),
    alt: "Two doctors reviewing a patient's chart in a hospital room",
  },
  facilityOverview: {
    src: pexelsPhoto(5452233),
    alt: "Clinicians in discussion over a project in a clinical setting",
  },
  clinicTeam: {
    src: pexelsPhoto(6129494, 1400),
    alt: "A multidisciplinary clinic team standing together in a hospital corridor",
  },
  teamTalking: {
    src: pexelsPhoto(5452190, 1400),
    alt: "Three doctors talking in a bright, modern clinic space",
  },
  outpatient: {
    src: pexelsPhoto(6129502),
    alt: "A group of healthcare professionals in hospital uniforms",
  },
  occupationalHealth: {
    src: pexelsPhoto(5452194),
    alt: "Doctors in lab coats having a discussion indoors",
  },
} as const;
