import creatorImage from './assets/creatorImage.jpeg'
import edit1 from './assets/edit1.jpg'
import edit2 from './assets/edit2.jpg'
import edit3 from './assets/edit3.jpg'
import about1 from './assets/20261027_154751.jpg'
import about2 from './assets/20261201_083747.jpg'
import about3 from './assets/IMG-20261009-WA0062.jpg'
import about4 from './assets/IMG-20261012-WA0004.jpg'
// ===== EDIT THIS FILE to customise the site =====
export const SITE = {
  brand: "Soby",
  whatsapp: "2348102389057", // country code + number, no "+" or spaces
  email: "sobu.lachi02@gmail.com",
  instagram: "_sobulachi_",
};

export const NAV = [
  ["Home", "#home"], ["Video Editing", "#editing"],
  ["About", "#about"], ["Contact", "#contact"],
];
//  ["UGC", "#ugc"],

// Sample CC0 clip (MDN). Replace `src` with your own videos; `poster` is optional.
const SAMPLE = "";
const img = (seed, w = 600, h = 800) => ``;

export const HERO_IMAGE = creatorImage;

// Keep each video's MP4 URL separate from its still-image thumbnail URL.
// Replace each poster with a unique ImageKit JPG/PNG URL when available.
export const EDITING = [
  {
    id: "edit-1",
    title: "Sample Edit 1",
    src: "https://ik.imagekit.io/pyy7iucfe/lv_0_20261024194713.mp4?updatedAt=17957879418509",
    poster: edit1,
  },
  { id: "edit-2",
    title: "Sample Edit 2", 
    src: "https://ik.imagekit.io/pyy7iucfe/1127(1).mp4",
    poster: edit2,
  },
  { id: "edit-3",
    title: "Sample Edit 3",
    src: "https://ik.imagekit.io/pyy7iucfe/Afking%20INTRO.mp4",
    poster:edit3
  },
  { id: "edit-4", title: "Sample Edit 4", src: SAMPLE, poster: img("edit4") },
];

// export const UGC = [1, 2, 3, 4].map((n) => ({
//   id: `ugc-${n}`, src: SAMPLE, poster: img(`ugc${n}`),
//   brand: `Sample Brand ${n}`,
//   description: "Sample campaign description. Replace with a real project summary.",
//   objective: ["Awareness", "Conversions", "Product demo", "Launch"][n % 4],
//   details: "Sample deliverable: 1 x 30s vertical video (placeholder).",
// }));
// export const UGC_INITIAL = 4;

// Add an image import above, then add an entry here. `src` can also be an image URL.
export const CAROUSEL = [
  { id: "about-1", src: about1, alt: "About photo 1" },
  { id: "about-2", src: about2, alt: "About photo 2" },
  { id: "about-3", src: about3, alt: "About photo 3" },
  { id: "about-4", src: about4, alt: "About photo 4" },
];

export const FAQS = [
  { q: "What are your rates?", a: "Rates depend on video length, complexity and number of revisions. Message me with your project for a quote." },
  { q: "What's your turnaround time?", a: "Most edits are delivered in 2-5 business days. Rush options are also available." },
];
