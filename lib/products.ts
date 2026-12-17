export const categories = ["Kitchen", "Home", "Pantry"] as const;
export type Category = (typeof categories)[number];

export type Product = {
  slug: string;
  name: string;
  category: Category;
  /** Whole rupees. */
  price: number;
  summary: string;
  description: string;
  details: string[];
  /** Background colour behind the illustration. */
  tint: string;
};

export const products: Product[] = [
  {
    slug: "brass-davara-set",
    name: "Brass davara set",
    category: "Kitchen",
    price: 649,
    summary: "Tumbler and saucer for filter coffee.",
    description:
      "A tumbler and a deep davara for cooling and frothing filter coffee. The rolled rim stays comfortable to hold when the coffee is hot.",
    details: ["Holds 150 ml", "Tin-lined brass", "Hand wash only"],
    tint: "#f6d98b",
  },
  {
    slug: "clay-cooking-pot",
    name: "Clay cooking pot",
    category: "Kitchen",
    price: 499,
    summary: "Slow, even heat for kuzhambu and rice.",
    description:
      "An unglazed clay pot with a fitted lid. It heats slowly and holds warmth long after the flame is off. Soak it overnight before the first use.",
    details: ["Holds 2 litres", "Unglazed clay", "For gas stoves"],
    tint: "#f3bfa6",
  },
  {
    slug: "neem-spoon-set",
    name: "Neem wood spoons",
    category: "Kitchen",
    price: 349,
    summary: "Three spoons that are gentle on pans.",
    description:
      "A serving spoon, a slotted spoon and a flat turner, each carved from a single piece of neem wood. They won't scratch non-stick pans.",
    details: ["Set of 3", "30 cm long", "Oil once a month"],
    tint: "#c5dfb4",
  },
  {
    slug: "brass-oil-lamp",
    name: "Brass oil lamp",
    category: "Home",
    price: 1299,
    summary: "A standing vilakku for the pooja shelf.",
    description:
      "A solid brass vilakku with a wide base that keeps it steady. The bowl unscrews from the stem for cleaning.",
    details: ["24 cm tall", "Solid brass", "Cotton wicks included"],
    tint: "#e9b8d0",
  },
  {
    slug: "handloom-towel",
    name: "Handloom towel",
    category: "Home",
    price: 299,
    summary: "Light checked cotton that dries fast.",
    description:
      "A thin, absorbent cotton towel in a classic check. It dries quickly and gets softer with every wash.",
    details: ["75 × 150 cm", "100% cotton", "Machine wash cold"],
    tint: "#b9d8ee",
  },
  {
    slug: "palm-leaf-basket",
    name: "Palm leaf basket",
    category: "Home",
    price: 449,
    summary: "Woven storage for fruit or laundry pegs.",
    description:
      "A sturdy round basket woven from dried palm leaf, with two handles. Wipe it with a dry cloth and keep it away from damp.",
    details: ["28 cm wide", "Dried palm leaf", "Two handles"],
    tint: "#bfe3d6",
  },
  {
    slug: "filter-coffee-powder",
    name: "Filter coffee powder",
    category: "Pantry",
    price: 280,
    summary: "Medium roast with 20% chicory.",
    description:
      "A medium roast blend of arabica and robusta with 20% chicory, ground for a South Indian filter. Keep it airtight after opening.",
    details: ["250 g", "80% coffee, 20% chicory", "Best within 3 months"],
    tint: "#d9c8ee",
  },
  {
    slug: "palm-jaggery",
    name: "Palm jaggery",
    category: "Pantry",
    price: 220,
    summary: "Dark karupatti with a smoky sweetness.",
    description:
      "Traditional karupatti made from palm sap. Crush it into coffee, or melt it for payasam and sweets.",
    details: ["500 g", "Made from palm sap", "Store in a dry place"],
    tint: "#f9cf9c",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
