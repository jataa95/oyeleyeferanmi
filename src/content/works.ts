import type { StaticImageData } from "next/image";
import ecstasy from "@/assets/works/ecstasy.jpg";
import expectation from "@/assets/works/expectation.jpg";
import endowed from "@/assets/works/endowed.jpg";
import bond from "@/assets/works/bond.jpg";
import seasonOfJoy2 from "@/assets/works/season-of-joy-2.jpg";
import embraceRose from "@/assets/works/embrace-nature-rose.jpg";
import embraceJade from "@/assets/works/embrace-nature-jade.jpg";
import splendor from "@/assets/works/splendor.jpg";
import africanRoyale from "@/assets/works/african-royale.jpg";
import blackTribe from "@/assets/works/black-tribe.jpg";

export type Thread = "Time" | "Love" | "Nature";

export type Work = {
  slug: string;
  title: string;
  /** Short line shown on cards and in meta descriptions. */
  line: string;
  /** The artist's own words, one paragraph per entry. */
  statement: string[];
  year: number;
  size: string;
  medium: string;
  available: boolean;
  series?: string;
  threads: Thread[];
  image: StaticImageData;
  /** Dominant colour, used for hover washes and page accents. */
  tone: string;
};

const ACRYLIC = "Acrylic on canvas";

export const works: Work[] = [
  {
    slug: "ecstasy",
    title: "Ecstasy",
    line: "A mirror, not of how we appear but how we are.",
    statement: [
      "Ecstasy is a mirror, not of how we appear but how we are, when the world falls away and only feelings remain.",
      "To be in ecstasy is to let go of control, of fear, of the grip of the mind, and to fall into something deeper, richer and more real. It is a moment that looks back at you and makes you feel everything all at once.",
    ],
    year: 2025,
    size: "35.5 × 35 in",
    medium: ACRYLIC,
    available: false,
    threads: ["Love"],
    image: ecstasy,
    tone: "#3a3c44",
  },
  {
    slug: "expectation",
    title: "Expectation (1)",
    line: "Though our hands are tied now, we still have expectations.",
    statement: [
      "This artwork is inspired by one of the many issues in the traditional Yoruba society where I am still growing up as a son of the soil.",
      "As I was growing up, and up till now, there has been this advice given to children born into low-class backgrounds, backed up by the adage “Se bí o ti mo”: cut your cloth according to your size.",
      "Society expects us to follow the lowly pattern of our family, as there are no opportunities or support coming from the family. Even though we accept and embrace this fate, we still have expectations: of breaking limits, of altering this lowly perception, of taking the space one day.",
      "We have expectations because deep down we know we want more, deserve more and are worth more. We expect that one day we will prove to society that “Eni tá ro pèé kòle pa àgó, ó wá kólé alárinrin”: the one we thought couldn’t build an ordinary hut has now built a mansion.",
      "Though our hands are tied now, nevertheless, we still have expectations.",
    ],
    year: 2024,
    size: "91 × 91 cm",
    medium: ACRYLIC,
    available: true,
    threads: ["Time"],
    image: expectation,
    tone: "#13804f",
  },
  {
    slug: "bond",
    title: "Bond",
    line: "What binds us together isn’t just blood.",
    statement: [
      "What binds us together isn’t just blood. Love binds us, Nature binds us, Time binds us together.",
      "The beauty of it all is that the bond that binds us together is the one that is inseparable.",
      "Even though we are sometimes held apart by thousands of miles, the bond that binds us is still there, just a step away.",
    ],
    year: 2025,
    size: "44 × 48 in",
    medium: ACRYLIC,
    available: true,
    threads: ["Love", "Time", "Nature"],
    image: bond,
    tone: "#1d3fae",
  },
  {
    slug: "endowed",
    title: "Endowed",
    line: "Not just clothed with natural beauty; nature compliments her too.",
    statement: [
      "The subject is not just clothed with her natural beauty; nature also compliments her. She has all it takes, and a reflection of virtues in her eyes.",
      "What surrounds her is nothing but endowment, which makes her complete.",
    ],
    year: 2025,
    size: "24 × 30 in",
    medium: ACRYLIC,
    available: true,
    threads: ["Nature"],
    image: endowed,
    tone: "#f2b31b",
  },
  {
    slug: "season-of-joy-2",
    title: "Season of Joy 2",
    line: "Joy is not only a feeling but a choice.",
    statement: [
      "In times like this, it is the season of joy: a time to unleash the lingering positive emotions that arise from within us. In this season of delight the air is alive with the sweet scent of blooming flowers, and memories, joy and happiness are engraved right in our hearts.",
      "We should be more receptive to joyful experiences and understand that joy is not only a feeling but a choice: a choice to see the beauty, feel the love and share the experience.",
      "Let our faces shine with joy always, like the blooming flowers, a symbol of beauty, joy and new life.",
    ],
    year: 2025,
    size: "30 × 30 in",
    medium: ACRYLIC,
    available: true,
    threads: ["Love", "Nature"],
    image: seasonOfJoy2,
    tone: "#f08a1c",
  },
  {
    slug: "splendor",
    title: "Splendor",
    line: "Beauty and meaning, through grand posture or a subtle moment of elegance.",
    statement: [
      "This artwork invites us to reflect on our own values, standards and priorities, and to consider the ways we seek to create beauty and meaning in our own lives: through a grand posture, subtle moments of elegance, or finding comfort in nature.",
      "By drawing visual insight from it, we can gain a deeper understanding of the way splendor shapes our perception, values, posture and composure.",
      "In this light, the work invites you to appreciate the imagination, creativity and beauty of a state of splendor.",
    ],
    year: 2025,
    size: "48 × 48 in",
    medium: ACRYLIC,
    available: true,
    threads: ["Time", "Nature"],
    image: splendor,
    tone: "#e94d7d",
  },
  {
    slug: "embrace-nature-rose",
    title: "Embrace Nature",
    series: "Embrace Nature",
    line: "Embrace your dry season. Enjoy your rainy days.",
    statement: [
      "As we navigate the complexities of our modern world, embracing nature has become more crucial than ever.",
      "Embrace Nature captures the idea of adaptation: a continual, dynamic way of living rests on our ability to blend into whatever changes occur at any given point.",
      "So embrace yourself like Mother Nature. Embrace your moment of the dry season; enjoy your moment of rainy days. The night shall surely turn to day.",
    ],
    year: 2025,
    size: "30 × 30 in",
    medium: ACRYLIC,
    available: true,
    threads: ["Nature", "Time"],
    image: embraceRose,
    tone: "#e8457a",
  },
  {
    slug: "embrace-nature-jade",
    title: "Embrace Nature",
    series: "Embrace Nature",
    line: "The night shall surely turn to day.",
    statement: [
      "As we navigate the complexities of our modern world, embracing nature has become more crucial than ever.",
      "Embrace Nature captures the idea of adaptation: a continual, dynamic way of living rests on our ability to blend into whatever changes occur at any given point.",
      "So embrace yourself like Mother Nature. Embrace your moment of the dry season; enjoy your moment of rainy days. The night shall surely turn to day.",
    ],
    year: 2025,
    size: "24 × 30 in",
    medium: ACRYLIC,
    available: true,
    threads: ["Nature", "Time"],
    image: embraceJade,
    tone: "#1f8f74",
  },
  {
    slug: "african-royale",
    title: "African Royale",
    line: "A visual symphony of beauty and majesty.",
    statement: [
      "Her natural beauty is graced by a well-patterned regalia. She exudes elegance and perfection: a visual symphony of beauty and majesty. She is adorned.",
      "Her presence is often graced by her delicately crafted hand fan, which complements her regalia and makes her essence glow.",
      "She is always admired, a role model for women in society. This artwork doesn’t celebrate African royalty alone; it captures the essence of a royal woman, whose beauty and grace cut across race.",
    ],
    year: 2025,
    size: "48 × 48 in (121 × 121 cm)",
    medium: ACRYLIC,
    available: false,
    threads: ["Time"],
    image: africanRoyale,
    tone: "#2e9b78",
  },
  {
    slug: "black-tribe",
    title: "Black Tribe (The Suri)",
    line: "Beauty, maturity and status, worn with pride.",
    statement: [
      "The Suri, an agro-pastoral people of the West Omo Zone in southern Ethiopia, are known for their unique traditions, including the lip plate, worn as a symbol of beauty, maturity and social status.",
      "Because of their remoteness, the Suri are among the least visited of the Omo Valley peoples. They are arguably the most beautifully decorated, renowned for ornate adornment achieved through painting, scarification, flowers and other natural objects.",
      "According to oral tradition, the lip plate was first worn to discourage slave traders from taking the women away.",
    ],
    year: 2025,
    size: "24 × 36 in",
    medium: ACRYLIC,
    available: true,
    threads: ["Time"],
    image: blackTribe,
    tone: "#ff5a1f",
  },
];

export const threads: Thread[] = ["Time", "Love", "Nature"];

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}

export function neighbours(slug: string) {
  const i = works.findIndex((w) => w.slug === slug);
  return {
    prev: works[(i - 1 + works.length) % works.length],
    next: works[(i + 1) % works.length],
  };
}

export function displayTitle(w: Work) {
  // Two canvases share the title "Embrace Nature"; tell them apart by size.
  return w.series ? `${w.title}, ${w.size.split(" (")[0]}` : w.title;
}
