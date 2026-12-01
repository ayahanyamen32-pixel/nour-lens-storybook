import portrait1 from "@/assets/portrait-1.jpg";
import portrait2 from "@/assets/portrait-2.jpg";
import portrait3 from "@/assets/portrait-3.jpg";
import event1 from "@/assets/event-1.jpg";
import event2 from "@/assets/event-2.jpg";
import event3 from "@/assets/event-3.jpg";
import grad1 from "@/assets/grad-1.jpg";
import grad2 from "@/assets/grad-2.jpg";
import grad3 from "@/assets/grad-3.jpg";

export type Category = "Portraits" | "Events" | "Graduations";

export type Photo = { src: string; alt: string; category: Category; tall: boolean };

export const PHOTOS: Photo[] = [
  { src: portrait1, alt: "Portrait of a young woman in a cream linen shirt lit by soft window light", category: "Portraits", tall: true },
  { src: event1, alt: "Wedding guests dancing under warm string lights at an evening reception", category: "Events", tall: false },
  { src: grad1, alt: "Smiling graduate in cap and gown holding a diploma on campus at golden hour", category: "Graduations", tall: true },
  { src: portrait2, alt: "Family of three laughing together outdoors at sunset", category: "Portraits", tall: false },
  { src: event2, alt: "Speaker on a warmly lit stage addressing a conference audience", category: "Events", tall: true },
  { src: grad2, alt: "Group of graduates throwing their caps into a clear sky", category: "Graduations", tall: false },
  { src: portrait3, alt: "Black and white studio portrait of a smiling man in soft side light", category: "Portraits", tall: true },
  { src: event3, alt: "Birthday celebration table with flowers, candles and a cake", category: "Events", tall: false },
  { src: grad3, alt: "Graduate embracing her mother after the graduation ceremony", category: "Graduations", tall: true },
];

export const SERVICES = [
  {
    title: "Portrait Photography",
    pkg: "Portrait Session",
    image: portrait1,
    alt: "Soft-lit portrait of a young woman",
    price: "From EGP 2,500",
    description: "Individual, couple and family portraits with relaxed direction, in studio or on location.",
    includes: ["1-hour session", "1 location", "20 edited images", "Online gallery"],
  },
  {
    title: "Event Photography",
    pkg: "Event Coverage",
    image: event1,
    alt: "Guests dancing at an evening celebration",
    price: "From EGP 6,000",
    description: "Documentary coverage of weddings, birthdays, engagements and corporate gatherings.",
    includes: ["Up to 4 hours coverage", "150+ edited images", "Candid & posed shots", "Online gallery"],
  },
  {
    title: "Graduation Photography",
    pkg: "Graduation Session",
    image: grad1,
    alt: "Graduate in cap and gown on campus",
    price: "From EGP 3,000",
    description: "Celebrate your milestone with solo, friends or family portraits on campus or ceremony day.",
    includes: ["90-minute session", "Gown & outfit changes", "30 edited images", "Online gallery"],
  },
] as const;

export const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const;

export const CONTACT = {
  email: "hello@nourlens.example",
  phone: "+20 100 000 0000",
  phoneHref: "+201000000000",
  location: "Cairo, Egypt",
};
