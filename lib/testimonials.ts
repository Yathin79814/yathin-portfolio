// Client testimonials shown in the "What clients say" section.
// Only entries with approved: true are displayed. Set it once the client has
// confirmed the exact wording (and the name/role they want shown).
export interface Testimonial {
  client: string;
  name: string;
  role: string;
  quote: string;
  approved: boolean;
}

export const clientNames = ["HXO Hub", "Influx Health", "Technewman"];

export const testimonials: Testimonial[] = [
  {
    client: "HXO Hub",
    name: "",
    role: "",
    quote:
      "Yathin turned our research and talking points into short videos doctors actually watch. He writes the script from the evidence, builds the voiceover and motion graphics, and ships each piece ready for LinkedIn and Reels.",
    approved: false,
  },
  {
    client: "Influx Health",
    name: "",
    role: "",
    quote:
      "Yathin kept up a daily pace of AI videos for our clinic campaigns without the quality slipping. Clear scripts, strong hooks and clean edits, and every video was ready for our compliance review.",
    approved: false,
  },
  {
    client: "Technewman",
    name: "",
    role: "",
    quote: "",
    approved: false,
  },
];
