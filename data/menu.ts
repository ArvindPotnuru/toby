/**
 * Transcribed verbatim from "Toby Menu NEW.pdf" — the kitchen's own menu is the
 * source of truth. Item names, prices, descriptions, and option lists are
 * reproduced exactly as printed, including lowercase descriptions and the
 * menu's own spellings ("Margarita", "tempuraed", "pico de gallo"). Do not
 * "correct" this copy.
 *
 * Prices are printed on the menu as plain integers ("Hummus | 10"); the
 * currency symbol is added when rendering.
 *
 * `glutenFree` follows the crossed-wheat symbol printed on the menu. Its
 * placement was read off the marker coordinates in the PDF, not inferred:
 * exactly six items carry it, and Caesar Salad (homemade crouton) and French
 * Onion Soup deliberately do not.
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
 * An option list printed under a group of items: salad add-ons, dressings,
 * pizza toppings, the handhelds substitutions. `label` is only set where the
 * menu prints a heading above the lines; `srLabel` names the unlabelled ones
 * for screen readers without adding visible copy.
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
 * add-ons and dressings are for the salads, not the soups.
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
        name: "Hummus",
        price: 10,
        description: "chickpea hummus, pita, green olives, carrot, celery",
      },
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
        name: "Chicken Potstickers",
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
        // U+26A1 exactly as printed, with no spaces and no emoji presentation
        // selector.
        name: "TGB⚡Wings",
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
            lines: ["chicken +$6 | shrimp +$7 | steak +$8"],
          },
          {
            label: "Dressings",
            lines: [
              "balsamic vinaigrette | sherry vinaigrette | ranch",
              "blue cheese | honey mustard | caesar",
            ],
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
        name: "Steak Frites",
        price: 29,
        description: "12 oz sirloin pub steak, truffle parmesan fries",
      },
      {
        name: "Roast Chicken",
        price: 22,
        glutenFree: true,
        description:
          "half chicken, fresh herbs, lemon herb butter, roasted potatoes, seasonal vegetables",
      },
      {
        name: "Lamb Shank",
        price: 27,
        glutenFree: true,
        description:
          "slow-cooked lamb shank, mashed potatoes, garlic spinach",
      },
      {
        name: "Pan Roasted Salmon",
        price: 28,
        glutenFree: true,
        description: "atlantic salmon, cauliflower rice, cranberry gastrique",
      },
      {
        name: "Shrimp Scampi",
        price: 24,
        description: "jumbo shrimp, garlic, butter, white wine, bucatini",
      },
      {
        name: "Lobster Ravioli",
        price: 24,
        description: "lobster, ricotta, roasted red pepper romesco",
      },
      {
        name: "Garden Fried Rice",
        price: 18,
        glutenFree: true,
        description:
          "fried rice, red pepper, onion, carrot, peas, mushroom, ginger, soy, sesame, sunny-side-egg",
      },
      {
        name: "Chicken Parmigiana",
        price: 20,
        description: "chicken cutlet, marinara, mozzarella, bucatini",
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
        name: "Steak Sandwich",
        price: 18,
        description:
          "sliced steak, mushroom, mozzarella, arugula, horseradish cream, semolina roll, fries",
      },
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
      {
        name: "Vegetable Gyro",
        price: 12,
        description:
          "seasonal vegetables, fresh herbs, romaine, tomato, red onion, tzatziki, homemade pita, fries",
      },
    ],
    notes: [
      { lines: ["Substitute an Impossible Burger Patty!"] },
      { lines: ["Gluten Free Buns Available"], glutenFree: true },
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

/* The WiFi credentials are also printed on the menu but are not published here. */
