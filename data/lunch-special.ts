/**
 * The lunch special, kept separate from the regular menus.
 *
 * Tomato Soup and the Toby Salad also appear on the food menu at their own
 * prices. Nothing here reads from `data/menu.ts` and nothing there reads from
 * this, so the regular menu keeps its own pricing.
 *
 * Transcribed from the printed lunch card ("Lunch Menu.webp"). The two picks
 * are priced together at $12.99, so no item carries a price of its own — the
 * one exception is the French Onion Soup, which the card prints with a "+$4"
 * against it, and the fries come with a sandwich rather than counting as a
 * third pick.
 *
 * Dine-in only: this is deliberately not wired to online ordering.
 */

/**
 * One pick within a course. Most are just a name; the card prints a line of
 * preparation choices under the Chicken Sandwich and a surcharge against the
 * French Onion Soup, so both are optional here rather than special-cased in
 * the page.
 */
export type LunchOption = {
  name: string;
  /** Preparation choices printed beneath the entry, as the card prints them. */
  note?: string;
  /** Dollars added to the $12.99 when this is one of the two picks. */
  surcharge?: number;
};

export const lunchSpecial = {
  price: 12.99,
  offer: "Choose Two: Sandwich, Soup, or Salad",
  availability: {
    days: "Monday – Friday",
    hours: "11:30 AM – 2:00 PM",
    /** Condensed to one line for the callouts and the hours panel. */
    short: "Mon–Fri · 11:30 AM–2 PM",
  },
  dineInOnly: "Dine-In Only",
  courses: [
    {
      id: "sandwich",
      title: "Sandwich",
      /** Comes with the sandwich; not a pick of its own. */
      included: "Fries Included",
      notes: [
        "Mayo, mixed greens, tomato, and red onion",
        "Choice of American or Mozzarella cheese",
      ],
      options: [
        {
          name: "Chicken Sandwich",
          note: "Chicken Salad, Grilled Chicken, or Fried Chicken",
        },
        { name: "Salmon Sandwich" },
        { name: "Turkey Sandwich" },
        { name: "Ham Sandwich" },
        { name: "Grilled Cheese" },
      ] as LunchOption[],
    },
    {
      id: "soup",
      title: "Soup",
      options: [
        { name: "Tomato Soup" },
        { name: "House Soup of the Day" },
        { name: "French Onion Soup", surcharge: 4 },
      ] as LunchOption[],
    },
    {
      id: "salad",
      title: "Salad",
      options: [
        { name: "Toby Salad" },
        { name: "Caesar Salad" },
      ] as LunchOption[],
    },
  ],
};

/** "$12.99" — the only menu price on the site that carries cents. */
export const lunchSpecialPrice = `$${lunchSpecial.price.toFixed(2)}`;
