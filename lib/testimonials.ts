// Client reviews for the "Reviews" section.
// A review is shown on the live site only when approved is true: set it once the client
// has confirmed the wording, rating, and the name/role they want shown.
// In local development (npm run dev) unapproved drafts are also shown, marked "Draft",
// so the layout can be previewed. They never appear in a production build.
export interface ClientLogo {
  name: string;
  logo: string; // path under /public
  tile: "light" | "dark";
}

export interface Review {
  client: string;
  name: string; // reviewer's name, as they want it shown
  role: string;
  date: string; // e.g. "Nov 2026"
  rating: number; // 1-5, as given by the client
  quote: string;
  approved: boolean;
}

// HXO Hub, Influx Health and KloudX logos were cropped from the end cards of their videos.
export const clients: ClientLogo[] = [
  { name: "HXO Hub", logo: "/logos/clients/hxo-hub.png", tile: "light" },
  { name: "Influx Health", logo: "/logos/clients/influx-health.png", tile: "light" },
  { name: "KloudX", logo: "/logos/clients/kloudx.png", tile: "dark" },
  { name: "Technumen", logo: "/logos/clients/technumen.png", tile: "dark" }, // from technumen.com
];

// Drafts to send each client for approval (see Downloads/new work/testimonial-requests.md).
export const reviews: Review[] = [
  {
    client: "HXO Hub",
    name: "",
    role: "",
    date: "",
    rating: 5,
    quote:
      "We'd send Yathin a survey stat and a rough angle, and he'd come back with a finished video that sounded like us, not like an ad. He checks the source before he writes a single line, which matters a lot when your audience is doctors.",
    approved: false,
  },
  {
    client: "Influx Health",
    name: "",
    role: "",
    date: "",
    rating: 5,
    quote:
      "Fast, reliable, and he gets healthcare. Yathin kept up with our daily content schedule, and his drafts needed very few changes before our compliance review.",
    approved: false,
  },
  {
    client: "KloudX",
    name: "",
    role: "",
    date: "",
    rating: 5,
    quote:
      "Explaining GPU infrastructure in under a minute is hard. Yathin took dense research, deal numbers and sourcing notes and turned them into shorts our audience could actually follow, without dumbing anything down.",
    approved: false,
  },
  {
    client: "Technumen",
    name: "",
    role: "",
    date: "",
    rating: 5,
    quote: "",
    approved: false,
  },
];
