/**
 * The lunch special, kept separate from the regular menus.
 *
 * Tomato Soup and the Toby Salad also appear on the food menu at their own
 * prices. Nothing here reads from `data/menu.ts` and nothing there reads from
 * this, so the regular menu keeps its own pricing.
 *
 * Transcribed from "Toby_Lunch_Special - Nov 15.pdf". The two picks are priced
 * together at $12.99, so no item carries a price of its own — and the fries
 * come with a sandwich rather than counting as a third pick.
 *
 * Dine-in only: this is deliberately not wired to online ordering.
 */

export const lunchSpecial = {
  price: 12.99,
  offer: "Choose Two: Sandwich, Soup, or Salad",
  availability: {
    days: "Monday – Thursday",
    hours: "12 Noon – 2:00 PM",
    /** Condensed to one line for the callouts and the hours panel. */
    short: "Mon–Thu · 12 Noon–2 PM",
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
        "Chicken Sandwich",
        "Salmon Sandwich",
        "Turkey Sandwich",
        "Ham Sandwich",
      ],
    },
    {
      id: "soup",
      title: "Soup",
      options: ["Tomato Soup", "House Soup of the Day"],
    },
    {
      id: "salad",
      title: "Salad",
      options: ["Toby Salad"],
    },
  ],
};

/** "$12.99" — the only menu price on the site that carries cents. */
export const lunchSpecialPrice = `$${lunchSpecial.price.toFixed(2)}`;
