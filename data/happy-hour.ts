/**
 * Happy hour, kept entirely separate from the regular menus.
 *
 * Several items appear on both — wings, spring rolls, mozzarella sticks, the
 * Kane Head High, the Bar Dog wines — at different prices. Nothing here reads
 * from `data/menu.ts` or `data/bar-menu.ts`, and nothing there reads from
 * this, so the regular menus keep their own prices.
 *
 * Items and prices are transcribed verbatim from "Happy Hour Menu - TGB.pdf",
 * including "Miller Light Draft" as the menu spells it and "Passionfruit" as
 * one word. The schedule is not printed on that menu and was supplied
 * separately.
 */

export type HappyHourItem = {
  name: string;
  price: number;
  description?: string;
  /** A further line beneath the description — the wing sauces, the choices. */
  options?: string[];
  /** Emphasised beneath the item, as with the wings' order minimum. */
  callout?: string;
  /** The menu prints a chilli beside this dish. */
  spicy?: boolean;
  /**
   * Overrides the "$6" price rendering where the menu prices differently —
   * the wings are a dollar each, not a dollar an order.
   */
  priceLabel?: string;
};

/**
 * One window, so this is a single object rather than a list. The late-night
 * sitting that used to run Sunday – Thursday, 9:00 PM – 11:00 PM has been
 * discontinued: the bar now closes at 10:00 PM every day, leaving no late
 * night for it to occupy.
 *
 * `title` is the label the hours panel prints above these times, where happy
 * hour sits alongside the kitchen and bar schedules and needs naming.
 */
export const happyHourSchedule = {
  title: "Happy Hour",
  days: "Monday – Thursday",
  hours: "3:00 PM – 6:00 PM",
};

/** Condensed to one line for the callouts and the hours panel. */
export const happyHourShort = "Mon–Thu 3–6 PM";

/**
 * Printed above the specials. It deliberately does not repeat the days and
 * times, which are set out directly above it on the page.
 */
export const happyHourNote =
  "Happy Hour prices apply to the drinks and food below.";

export const happyHourDrinks: HappyHourItem[] = [
  { name: "Kane Head High", price: 6 },
  { name: "Miller Light Draft", price: 4 },
  { name: "Michelob Ultra Draft", price: 4 },
  {
    name: "Bar Dog Wines by the Glass",
    price: 6,
    options: [
      "Cabernet Sauvignon | Pinot Noir | Pinot Grigio | Chardonnay | Sauvignon Blanc",
    ],
  },
  { name: "Aveleda Rosé by the Glass", price: 6 },
  {
    name: "House Mixed Drinks",
    price: 8,
    description: "single liquor + single mixer",
  },
  {
    name: "Chinola Martinis",
    price: 10,
    description: "american harvest vodka + your choice of:",
    options: [
      "Chinola Mango | Chinola Passionfruit | Chinola Pineapple | Chinola Guava",
    ],
  },
];

export const happyHourFood: HappyHourItem[] = [
  {
    name: "Wings",
    price: 1,
    // A dollar per wing, not per order, so the price is spelled out rather
    // than rendered as a bare "$1".
    priceLabel: "$1 each",
    description: "choice of sauce, carrots, celery",
    options: ["TGB spice blend | buffalo | bbq"],
    callout: "Minimum 5 per order",
  },
  {
    name: "Chili Garlic Flat Bread",
    price: 7,
    spicy: true,
    description: "thai chilis, mozzarella, garlic, cilantro",
  },
  {
    name: "Chicken Meatballs",
    price: 10,
    description: "ground chicken, garlic, spices",
  },
  {
    name: "Vegetable Spring Rolls",
    price: 6,
    description:
      "cabbage, bean sprout, carrot, green onion, wonton, soy ginger sauce",
  },
  {
    name: "Mozzarella Sticks",
    price: 6,
    description: "cheese sticks, seasoned bread crumbs, marinara",
  },
];
