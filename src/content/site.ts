export const site = {
  name: "Oyeleye Feranmi",
  fullName: "Oluwaferanmi Oyeleye",
  handle: "oyeleyeferanmi",
  url: "https://oyeleyeferanmi.vercel.app",
  email: "oyeleyeferanmi10@gmail.com",
  instagram: "https://www.instagram.com/oyeleyeferanmi/",
  tagline: "Abstract to realism.",
  themes: "Time, Love and Nature",
  description:
    "Oyeleye Feranmi is a Nigerian painter working in acrylic on canvas: portraits built from fragmented skin, triangle-patterned cloth, flowers and monarch butterflies, exploring Time, Love and Nature.",
};

export const nav = [
  { href: "/#threads", label: "Threads" },
  { href: "/#collection", label: "Collection" },
  { href: "/#exhibitions", label: "Exhibitions" },
  { href: "/#studio", label: "Studio" },
  { href: "/#collect", label: "Collect" },
];

export const exhibitions = [
  {
    title: "Can you imagine?",
    venue: "Hennepin Avenue United Methodist Church",
    city: "Minneapolis, USA",
    date: "October 2026",
    work: "Season of Joy",
    details: "Acrylic on canvas · 24 × 30 in · 2025",
    note:
      "Season of Joy hung in “Can you imagine?”, an exhibition of 32 portraits from around the world assembled by the Nordic Art Collector, and was chosen for the cover of the Sunday worship bulletin.",
    credits: [
      { label: "Exhibited by", name: "Nordic Art Collector", href: "https://www.instagram.com/nordicartcollector/" },
      { label: "Represented for sale by", name: "Hagen Hus Gallery", href: "https://www.hagenhusgallery.com" },
    ],
  },
];

export function enquiryHref(subject: string) {
  const body = `Hello Feranmi,\n\nI'm interested in "${subject}". Could you share the price, availability and shipping details?\n\nThank you,\n`;
  return `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${subject}`)}&body=${encodeURIComponent(body)}`;
}
