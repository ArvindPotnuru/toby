/**
 * Transcribed verbatim from "Toby Menu NEW - Google Docs.pdf" (page 1) — the
 * kitchen's own menu is the source of truth. Item names, prices, descriptions,
 * and option lists are reproduced exactly as printed, including lowercase
 * descriptions and the menu's own spellings ("Margarita", "tempuraed",
 * "pico de gallo") and its hyphen in "Toppings - $2 Each". Do not "correct"
 * this copy.
 *
 * Prices are printed on the menu as plain integers ("Wings | 10"); the
 * currency symbol is added when rendering.
 *
 * `glutenFree` follows the crossed-wheat symbol printed on the menu. Exactly
 * six dishes carry it, and Caesar Salad (homemade crouton) and French Onion
 * Soup deliberately do not.
 */

export type MenuItem = {
  name: string;
  price: number;
  description?: string;
  glutenFree?: boolean;
  /** Option list printed directly beneath this item — the wing sauces. */
  options?: string[];
};

/**
 * An option list printed under a group of items: salad add-ons, pizza
 * toppings, the handhelds substitutions. `label` is only set where the menu
 * prints a heading above the lines; `srLabel` names the unlabelled ones for
 * screen readers without adding visible copy.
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
        description: "chickpea tempuraed onion rings, sriracha ketchup",
      },
      {
        name: "Mozzarella Sticks",
        price: 9,
        description: "breaded cheese sticks, marinara",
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
    ],
  },
  {
    id: "soups-salads",
    title: "SOUPS + SALADS",
    groups: [
      {
        title: "Soups",
        items: [
          { name: "French Onion Soup", price: 10 },
          { name: "Soup of the Day", price: 8 },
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
              "arugula, blue cheese crumbles, roasted walnut, dried cranberry, sherry vinaigrette",
          },
        ],
        notes: [
          {
            srLabel: "Salad add-ons",
            lines: ["chicken +$6 | shrimp +$7 | salmon +$8 | steak +$8"],
          },
        ],
      },
    ],
  },
  {
    id: "pizza",
    title: "PIZZA",
    items: [
      { name: "10” Cheese Pizza", price: 8 },
      { name: "10” Margarita Pizza", price: 10 },
    ],
    notes: [
      {
        label: "Toppings - $2 Each",
        lines: [
          "pepperoni | chicken | meatball | bacon",
          "bell pepper | onion | mushroom | jalapeño | fresh garlic",
        ],
      },
    ],
  },
  {
    id: "mains",
    title: "MAINS",
    items: [
      {
        name: "NY Strip",
        price: 32,
        description:
          "NY strip steak, gravy, mashed potatoes, seasonal vegetables",
      },
      {
        name: "Roast Chicken",
        price: 22,
        glutenFree: true,
        description:
          "half chicken, fresh herbs, gravy, mashed potatoes, seasonal vegetables",
      },
      {
        name: "Lamb Shank",
        price: 27,
        glutenFree: true,
        description:
          "slow-cooked lamb shank, mashed potatoes, garlic spinach",
      },
      {
        name: "Grilled Salmon",
        price: 28,
        glutenFree: true,
        description:
          "atlantic salmon, white rice, tomato chutney, seasonal vegetables",
      },
      {
        name: "Garden Fried Rice",
        price: 18,
        glutenFree: true,
        description:
          "fried rice, red pepper, onion, carrot, peas, mushroom, ginger, soy, sesame, sunny-side-egg",
      },
      {
        name: "Shrimp Scampi",
        price: 24,
        description: "jumbo shrimp, garlic, butter, white wine, linguini",
      },
      {
        name: "Lobster Ravioli",
        price: 24,
        description: "lobster, ricotta, roasted red pepper romesco",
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
        description: "spaghetti, meatballs, marinara, parmesan",
      },
      {
        name: "Chicken Rice Bowl",
        price: 20,
        description: "chicken stew, yogurt, spices, tomato, rice, pita",
      },
      {
        name: "Lamb or Goat Rice Bowl",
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
          "brisket, chuck & short rib blend, arugula, tomato, red onion, american cheese, black garlic aioli, brioche, fries",
      },
      {
        name: "Bacon Blu Burger",
        price: 17,
        description:
          "brisket, chuck & short rib blend, bacon onion jam, blue cheese crumbles, bacon, mixed greens, brioche, fries",
      },
      {
        name: "Mushroom Swiss Burger",
        price: 16,
        description:
          "brisket, chuck & short rib blend, mushroom, swiss, arugula, truffle mayo, brioche, fries",
      },
      {
        name: "Toby Tacos",
        price: 14,
        description:
          "seasoned chicken, pico de gallo, cheddar, jack, lime crema, cilantro, flour tortilla, rice",
      },
    ],
    notes: [
      {
        srLabel: "Burger substitutions",
        lines: [
          "Substitute an Impossible Burger Patty! | Gluten Free Buns Available",
        ],
        glutenFree: true,
      },
    ],
  },
  {
    id: "sides",
    title: "SIDES",
    // The menu prints the sides as bare name-and-price lines, with no
    // descriptions. None are invented here.
    items: [
      { name: "Creamed Spinach", price: 8 },
      { name: "Sautéed Broccoli", price: 7 },
      { name: "Fries", price: 5 },
      { name: "Truffle Parmesan Fries", price: 7 },
      { name: "Rice", price: 6 },
      { name: "Mashed Potatoes", price: 6 },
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
  "Please inform your server of any allergies.",
  "Consuming raw or undercooked meat, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.",
];

/*
 * The guest WiFi network and password are also printed at the foot of the
 * menu, but are deliberately not published here — the menu page is public and
 * indexable, and the credentials are for guests in the dining room.
 */
