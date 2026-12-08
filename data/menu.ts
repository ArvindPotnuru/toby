/**
 * Transcribed verbatim from "Toby Menu NEW 12_1_26.pdf" (pages 1 and 2) — the
 * kitchen's own menu is the source of truth. Item names, prices,
 * descriptions, and option lists are reproduced exactly as printed, including
 * the lowercase descriptions and the menu's own spellings ("pico de gallo",
 * "Monterey Jack"). Do not "correct" this copy.
 *
 * One exception: the Kids Menu section is not on the printed menu at all. It
 * is published only on Toast Online Ordering, and is transcribed from there.
 * Its own comment records that. Toast is the source of truth for that section
 * and the printed PDF for every other one, so the two are checked separately
 * whenever either changes.
 *
 * Prices are printed on the menu as plain integers ("Wings | 10"); the
 * currency symbol is added when rendering. The two soups print two prices
 * each, with no size labels against them, so both are shown as printed.
 *
 * `glutenFree` follows the crossed-wheat symbol printed on the menu. Four
 * dishes carry it — the two salads, the lamb shank and the salmon. Caesar
 * Salad (homemade crouton), French Onion Soup and Roast Chicken deliberately
 * do not.
 */

export type MenuItem = {
  name: string;
  price: number;
  /**
   * A second price, for the soups the menu prints as "10/15". The menu gives
   * no size labels for the two, so none are invented — both are shown as
   * printed.
   */
  secondPrice?: number;
  description?: string;
  glutenFree?: boolean;
  /** Option list printed directly beneath this item — the wing sauces. */
  options?: string[];
};

/**
 * An option list printed under a group of items: the salad add-ons, the
 * handhelds substitutions, the soft drink choices. `label` is only set where
 * the menu prints a heading above the lines; `srLabel` names the unlabelled
 * ones for screen readers without adding visible copy.
 */
export type MenuNote = {
  label?: string;
  srLabel?: string;
  lines: string[];
  glutenFree?: boolean;
};

/**
 * A labelled run of items inside a section. Only used where a section mixes
 * two kinds of dish and the options below apply to just one of them — the
 * add-ons are for the salads, not the soups.
 */
export type MenuGroup = {
  title?: string;
  items: MenuItem[];
  notes?: MenuNote[];
};

export type MenuSection = {
  id: string;
  title: string;
  /**
   * A condition that applies to every item in the section, stated once under
   * the heading rather than repeated against each dish. Only for conditions
   * that genuinely cover the whole section — anything narrower belongs in
   * `notes`, or on the item itself.
   */
  intro?: string;
  items?: MenuItem[];
  groups?: MenuGroup[];
  notes?: MenuNote[];
};

export const menuSections: MenuSection[] = [
  {
    id: "starters",
    title: "STARTERS",
    items: [
      {
        name: "Salmon Cakes",
        price: 15,
        description: "housemade salmon cakes, tartar sauce",
      },
      {
        name: "Garlic Shrimp",
        price: 14,
        description: "jumbo shrimp, garlic, butter, white wine, garlic pita",
      },
      {
        name: "Chicken Dumplings",
        price: 10,
        description: "chicken, green onion, peppers, soy ginger sauce",
      },
      {
        name: "Onion Rings",
        price: 8,
        description: "onion rings, TGB spices",
      },
      {
        name: "Mozzarella Sticks",
        price: 9,
        description: "cheese sticks, seasoned bread crumbs, marinara",
      },
      {
        name: "Vegetable Spring Rolls",
        price: 9,
        description:
          "cabbage, bean sprout, carrot, green onion, wonton, soy ginger sauce",
      },
      {
        name: "Eggplant Rollatini",
        price: 14,
        description:
          "eggplant, whipped ricotta, spinach, mozzarella, marinara",
      },
      {
        name: "Fried Shrimp",
        price: 15,
        description: "jumbo shrimp, seasoned bread crumbs, tartar sauce",
      },
      {
        name: "Wings",
        price: 10,
        description: "ten wings, choice of sauce, carrots, celery",
        options: ["TGB spice blend | buffalo | bbq"],
      },
      {
        name: "Hummus",
        price: 11,
        // No comma before "and" — the card prints it that way.
        description: "fresh pita, celery, carrots and olives",
      },
    ],
  },
  {
    id: "soups-salads",
    title: "SOUPS + SALADS",
    groups: [
      {
        title: "Soups",
        items: [
          { name: "French Onion Soup", price: 10, secondPrice: 15 },
          { name: "Tomato Soup", price: 8, secondPrice: 13 },
        ],
      },
      {
        title: "Salads",
        items: [
          {
            name: "Toby Salad",
            price: 8,
            glutenFree: true,
            description:
              "mixed greens, cherry tomato, red onion, green pepper, cucumber, carrot, balsamic vinaigrette",
          },
          {
            name: "Caesar Salad",
            price: 10,
            description:
              "romaine, parmesan, homemade crouton, caesar dressing",
          },
          {
            name: "Arugula Cranberry Salad",
            price: 11,
            glutenFree: true,
            description:
              "arugula, dried cranberry, blue cheese crumbles, roasted walnut, cranberry vinaigrette",
          },
        ],
        notes: [
          {
            srLabel: "Salad add-ons",
            lines: ["chicken +$6 | shrimp +$7 | salmon +$8 | steak +$9"],
          },
        ],
      },
    ],
  },
  {
    id: "mains",
    title: "MAINS",
    items: [
      {
        name: "Lamb Shank",
        price: 27,
        glutenFree: true,
        description:
          "slow-cooked lamb shank, mashed potatoes, garlic spinach",
      },
      {
        name: "NY Strip",
        price: 32,
        description:
          "sliced NY strip steak, gravy, mashed potatoes, seasonal vegetables",
      },
      {
        name: "Roast Chicken",
        price: 22,
        description:
          "half chicken, fresh herbs, gravy, mashed potatoes, seasonal vegetables",
      },
      {
        name: "Grilled Salmon",
        price: 28,
        glutenFree: true,
        description: "atlantic salmon, white rice, seasonal vegetables",
      },
      {
        name: "Shrimp Scampi",
        price: 24,
        description: "jumbo shrimp, garlic, butter, white wine, linguini",
      },
      {
        name: "Lobster Ravioli",
        price: 24,
        description: "lobster, ricotta, sundried tomato, peas, cream",
      },
      {
        name: "Cheese Ravioli",
        price: 22,
        description: "ricotta, marinara",
      },
      {
        name: "Chicken Parmigiana",
        price: 20,
        description: "chicken cutlet, marinara, mozzarella, linguini",
      },
      {
        name: "Eggplant Parmigiana",
        price: 20,
        description: "eggplant cutlet, marinara, mozzarella, linguini",
      },
      {
        name: "Spaghetti and Meatballs",
        price: 20,
        description: "spaghetti, meatballs, marinara",
      },
      // The card prints the spice choice inside the dish name, so it is kept
      // there rather than moved into the description.
      {
        name: "Chicken Rice Bowl (Choice of Spice Level)",
        price: 20,
        description:
          "chicken stew, tomato, onion, cardamom, spices, rice, pita",
      },
      {
        name: "Lamb or Goat Rice Bowl (Choice of Spice Level)",
        price: 22,
        description:
          "choice lamb or goat stew, tomato, onion, cardamom, spices, rice, pita",
      },
    ],
  },
  {
    id: "handhelds",
    title: "HANDHELDS",
    items: [
      {
        name: "Toby Burger",
        price: 16,
        description:
          "brisket, chuck & short rib blend, mixed greens, tomato, red onion, choice of cheese, brioche, fries",
      },
      {
        name: "Bacon Blu Burger",
        price: 17,
        description:
          "brisket, chuck & short rib blend, blue cheese crumbles, bacon, mixed greens, brioche, fries",
      },
      {
        name: "Toby Tacos",
        price: 14,
        description:
          "seasoned chicken, pico de gallo, cheddar, Monterey Jack, lime crema, cilantro, flour tortilla, rice",
      },
    ],
    notes: [
      {
        srLabel: "Burger substitutions",
        lines: [
          "Substitute a Veggie Burger Patty! | Gluten Free Buns Available",
        ],
        glutenFree: true,
      },
    ],
  },
  {
    id: "kids-menu",
    title: "KIDS MENU",
    /*
     * From Toast Online Ordering, not the printed menu. Toast gives all six
     * items the same price and the same description, which is just the item's
     * own name followed by "served with choice of drink, side, and ice
     * cream." Printing that six times would read as the name twice over, so
     * the condition is stated once above the list instead — the same way the
     * menu handles its other section-wide option lists.
     *
     * This only holds while every item carries the condition. If Toast ever
     * publishes a kids item without the drink/side/ice cream, the sentence
     * has to move back onto the individual items.
     *
     * Toast lists no descriptions beyond that sentence, and no age limits or
     * portion sizes, so none are invented here.
     */
    intro: "Served with choice of drink, side, and ice cream.",
    items: [
      { name: "Kids Cheese Pizza", price: 8 },
      { name: "Kids Mac & Cheese", price: 8 },
      { name: "Kids Chicken Fingers", price: 8 },
      { name: "Kids Grilled Chicken", price: 8 },
      { name: "Kids Cheeseburger", price: 8 },
      { name: "Kids Spaghetti & Meatballs", price: 8 },
    ],
    /*
     * The side that comes with the meal, so these are choices rather than
     * priced dishes — nothing here is the paid Sides section below, which
     * keeps its own prices. Printed beneath the entrées on the card, and in
     * the card's order.
     */
    notes: [
      {
        label: "Choice of Side",
        lines: ["Mashed Potatoes | Rice | Fries | Veggies | Salad | Pasta"],
      },
    ],
  },
  {
    id: "sides",
    title: "SIDES",
    // The menu prints the sides as bare name-and-price lines, with no
    // descriptions. None are invented here.
    items: [
      { name: "Mashed Potatoes", price: 6 },
      { name: "Rice", price: 6 },
      { name: "Fries", price: 5 },
      { name: "Truffle Parmesan Fries", price: 7 },
      { name: "Macaroni Salad", price: 6 },
      { name: "Spinach", price: 7 },
      { name: "Broccoli", price: 7 },
      { name: "Coleslaw", price: 6 },
      { name: "Mixed Veggies", price: 6 },
    ],
  },
  {
    id: "soft-drinks",
    title: "SOFT DRINKS",
    // The menu prints no prices for these, so none are shown. They are listed
    // the way the menu lists them — as two labelled runs of choices — which is
    // the same treatment the wing sauces and handhelds substitutions use.
    notes: [
      {
        label: "Fountain",
        lines: [
          "Coke | Diet Coke | Coke Zero | Sprite | Seagrams Ginger Ale | Fuze Lemon Tea | Minute Maid Lemonade",
        ],
      },
      {
        label: "Glass Bottles",
        lines: ["Cane Sugar Coke | Jarritos Grapefruit Soda"],
      },
      {
        label: "Bottled Water",
        lines: ["Evian Still | Sanpellegrino Sparkling"],
      },
    ],
  },
];

/** The crossed-wheat symbol's legend, printed at the foot of the menu. */
export const menuGlutenFreeLegend = "Gluten Free";

/**
 * The allergy notice and the raw/undercooked consumer advisory, verbatim from
 * the foot of the printed menu. The advisory is a health-code requirement on
 * menus in many jurisdictions, so it is published here too.
 */
export const menuDisclaimers = [
  // Printed as a continuation of the gluten-free legend above it, which is
  // where it renders: directly beneath the crossed-wheat key.
  "Other items can be modified to become gluten-free. Please ask your server or bartender.",
  "Please inform your server of any allergies.",
  "Consuming raw or undercooked meat, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.",
];

/*
 * The guest WiFi network and password are also printed at the foot of the
 * menu, but are deliberately not published here — the menu page is public and
 * indexable, and the credentials are for guests in the dining room.
 */
