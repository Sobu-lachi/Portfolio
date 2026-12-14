import creatorImage from './assets/creatorImage.jpeg'
import edit1 from './assets/edit1.jpg'
import edit2 from './assets/edit2.jpg'
import edit3 from './assets/edit3.jpg'
import edit4 from './assets/edit4.png'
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


export const HERO_IMAGE = creatorImage;

// Keep each video's MP4 URL separate from its still-image thumbnail URL.
// Replace each poster with a unique ImageKit JPG/PNG URL when available.
export const EDITING = [
  {
    id: "edit-1",
    title: "Sample Edit 1",
    src: "https://ik.imagekit.io/pyy7iucfe/lv_0_20261024194713.mp4?updatedAt=17957879418509",
    poster: edit1,
    description: "A short-form podcast-style video. ",
    objective: "To communicate the speaker's message in an engaging format while maintaining audience attention.",
    details: "Short form talking-head/podcast clip using typoraphy focused edits.",
  },
  { id: "edit-2",
    title: "Sample Edit 2", 
    src: "https://ik.imagekit.io/pyy7iucfe/1127(1).mp4",
    poster: edit2,
    description: "A relatable story-driven talking-head video that introduces Teach Another Woman.",
    objective: "To connect with women especially young women looking for mentorship and drive visits to teachanotherwoman.org.",
    details: "Short-form talking-head video wit simple typography edts with focus on viewer retention through keyword emphasis.",
  },
  { id: "edit-3",
    title: "Sample Edit 4",
    src: "https://ik.imagekit.io/pyy7iucfe/1203.mp4",
    poster:edit3,
    description: "An educational and informational talking-head video presentation.",
    objective: "To make the speaker's message accessible as well as engaging whilst ensuring user's connection with the information being shared. ",
    details: "Short-form Educational talking-head video with animated Typograhy edits.",
  },
  { id: "edit-4",
    title: "Sample Edit 4",
    src: "https://ik.imagekit.io/pyy7iucfe/Opay%20Edit.mp4",
    poster:edit4,
    description: "A short promotional video showcasing Opay's digital payment services and encouraging users to download the app.",
    objective: "To highlight the convenience of using the application.",
    details: "A short form Motion Graphics promotional advertisement.",
  },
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
