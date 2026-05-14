export type MenuItem = {
  name: string;
  price: number | string;
  description?: string;
};

export type MenuSubsection = {
  title: string;
  items: MenuItem[];
};

export type MenuSection = {
  id: string;
  title: string;
  note?: string;
  subsections?: MenuSubsection[];
  items?: MenuItem[];
};

export const menuSections: MenuSection[] = [
  {
    id: "zuppe-insalate",
    title: "Zuppe & Insalate",
    subsections: [
      {
        title: "Soups",
        items: [
          {
            name: "Italian Wedding Soup",
            price: 9.0,
            description:
              "Mini meatballs, escarole, acini di pepe, and parmesan broth",
          },
          {
            name: "Tomato Basil",
            price: 8.0,
            description:
              "San Marzano tomatoes, fresh basil, crostini, and olive oil",
          },
        ],
      },
      {
        title: "Salads",
        items: [
          {
            name: "House Chopped",
            price: 14.0,
            description:
              "Iceberg, salami, provolone, pepperoncini, chickpeas, Italian vinaigrette",
          },
          {
            name: "Classic Caesar",
            price: 13.0,
            description:
              "Romaine, shaved parmesan, garlic croutons, house Caesar dressing",
          },
          {
            name: "Caprese",
            price: 15.0,
            description:
              "Fresh mozzarella, heirloom tomato, basil, balsamic glaze, EVOO",
          },
          {
            name: "Arugula & Prosciutto",
            price: 16.0,
            description:
              "Baby arugula, thin-sliced prosciutto, lemon vinaigrette, pecorino",
          },
        ],
      },
    ],
  },
  {
    id: "antipasti",
    title: "Antipasti",
    items: [
      {
        name: "Whipped Ricotta Crostini",
        price: 14.0,
        description:
          "Honey, cracked pepper, toasted focaccia, fresh herbs",
      },
      {
        name: "Fried Mozzarella Sticks",
        price: 13.0,
        description:
          "Beer-battered mozzarella, marinara, grated parmesan",
      },
      {
        name: "Italian Meatballs",
        price: 15.0,
        description:
          "Nonna-style beef & pork meatballs, Sunday gravy, whipped ricotta",
      },
      {
        name: "Charred Octopus",
        price: 22.0,
        description:
          "Fingerling potatoes, olives, cherry peppers, lemon conserva",
      },
      {
        name: "Eggplant Rollatini",
        price: 16.0,
        description:
          "Thin-sliced eggplant, ricotta, mozzarella, marinara bake",
      },
      {
        name: "Grilled Artichokes",
        price: 14.0,
        description:
          "Herb-lemon butter, pecorino Romano",
      },
      {
        name: "Tony's Hot Cherry Peppers & Sausage",
        price: 17.0,
        description:
          "Sweet & hot peppers, fennel sausage, white wine, grilled bread",
      },
    ],
  },
  {
    id: "pasta",
    title: "House Pasta",
    note: "Substitute gluten-free pasta +4",
    items: [
      {
        name: "Spaghetti & Meatballs",
        price: 22.0,
        description:
          "Slow-simmered marinara, parmesan, basil",
      },
      {
        name: "Rigatoni alla Vodka",
        price: 24.0,
        description:
          "Pink cream sauce, pancetta, basil, pecorino",
      },
      {
        name: "Fettuccine Alfredo",
        price: 21.0,
        description:
          "Parmesan cream, cracked pepper (add grilled chicken +8)",
      },
      {
        name: "Linguine alle Vongole",
        price: 26.0,
        description:
          "Little neck clams, white wine, garlic, parsley, lemon",
      },
      {
        name: "Lasagna Bolognese",
        price: 24.0,
        description:
          "Layers of pasta, ricotta, mozzarella, meat ragù, béchamel",
      },
      {
        name: "Penne Arrabbiata",
        price: 19.0,
        description:
          "Spicy tomato, garlic, chili, parsley (add shrimp +10)",
      },
      {
        name: "Lobster Fra Diavolo",
        price: 38.0,
        description:
          "Spicy marinara, lobster tail, linguine, herbs",
      },
    ],
  },
  {
    id: "forno-griglia",
    title: "Wood Oven & Grill",
    note: "Served with rosemary potatoes or seasonal vegetables",
    items: [
      {
        name: "Brick Chicken",
        price: 28.0,
        description:
          "Half bird, herb marinade, crispy skin, lemon",
      },
      {
        name: "Bone-In Pork Chop",
        price: 32.0,
        description:
          "Cherry pepper agrodolce, charred lemon",
      },
      {
        name: "Dry-Aged NY Strip",
        price: 46.0,
        description:
          "16 oz, Tuscan herbs, garlic butter",
      },
      {
        name: "Filet Mignon",
        price: 42.0,
        description:
          "8 oz center cut, red wine reduction",
      },
      {
        name: "Lamb Chops Scottadito",
        price: 44.0,
        description:
          "Rosemary, garlic, mint salsa verde",
      },
      {
        name: "Salmon Oreganata",
        price: 32.0,
        description:
          "Herb breadcrumbs, white wine, lemon butter",
      },
      {
        name: "Mixed Grill for Two",
        price: 85.0,
        description:
          "Steak, sausage, chicken, peppers — chef's selection",
      },
    ],
  },
  {
    id: "classics",
    title: "Italian-American Classics",
    note: "Served with spaghetti marinara or side Caesar upgrade +4",
    items: [
      {
        name: "Chicken Parmesan",
        price: 26.0,
        description:
          "Breaded cutlet, mozzarella, sunday gravy",
      },
      {
        name: "Eggplant Parmesan",
        price: 23.0,
        description:
          "Layered eggplant, ricotta, mozzarella, marinara",
      },
      {
        name: "Veal Marsala",
        price: 32.0,
        description:
          "Wild mushrooms, Marsala wine sauce",
      },
      {
        name: "Chicken Francese",
        price: 25.0,
        description:
          "Egg-battered cutlets, lemon white wine sauce",
      },
      {
        name: "Shrimp Scampi",
        price: 29.0,
        description:
          "Garlic, butter, white wine, parsley over linguine",
      },
      {
        name: "Saltimbocca alla Romana",
        price: 34.0,
        description:
          "Veal, prosciutto, sage, Marsala brown butter",
      },
    ],
  },
  {
    id: "pizza",
    title: "Pinsa Romana",
    note: "Light, airy crust — 12\"",
    items: [
      {
        name: "Margherita",
        price: 18.0,
        description:
          "San Marzano tomato, fresh mozzarella, basil",
      },
      {
        name: "Pepperoni",
        price: 20.0,
        description:
          "Cup-and-char pepperoni, mozzarella, oregano",
      },
      {
        name: "Bianca Prosciutto",
        price: 22.0,
        description:
          "Garlic cream, arugula, prosciutto, lemon",
      },
      {
        name: "Spicy Soppressata",
        price: 21.0,
        description:
          "Hot honey, ricotta dollops, mozzarella",
      },
    ],
  },
  {
    id: "contorni",
    title: "Contorni",
    items: [
      {
        name: "Garlic Broccoli Rabe",
        price: 11.0,
        description:
          "Olive oil, chili flakes",
      },
      {
        name: "Truffle Parmesan Fries",
        price: 12.0,
        description:
          "House aioli",
      },
      {
        name: "Roasted Mushrooms",
        price: 10.0,
        description:
          "Herbs, garlic, lemon",
      },
      {
        name: "Whipped Ricotta Bread Service",
        price: 9.0,
        description:
          "Warm focaccia",
      },
      {
        name: "Side Sunday Gravy",
        price: 6.0,
      },
    ],
  },
  {
    id: "kids",
    title: "Kids Menu",
    note: "Includes soft drink and scoop of gelato",
    items: [
      { name: "Buttered Noodles", price: 8.99 },
      { name: "Chicken Fingers & Fries", price: 8.99 },
      { name: "Cheese Pizza", price: 8.99 },
      { name: "Mac & Cheese", price: 8.99 },
      { name: "Mozzarella Sticks", price: 8.99 },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    items: [
      {
        name: "Espresso / Americano",
        price: 4.0,
      },
      {
        name: "Cappuccino / Latte",
        price: 5.5,
      },
      {
        name: "Italian Sodas",
        price: 4.5,
        description: "Limonata, aranciata, chinotto",
      },
      {
        name: "Coffee / Tea",
        price: 3.5,
      },
      {
        name: "Soda",
        price: 3.5,
        description: "Coke, Diet Coke, Sprite, Ginger Ale",
      },
    ],
  },
  {
    id: "dolci",
    title: "Dolci",
    items: [
      {
        name: "Tiramisu",
        price: 10.0,
        description:
          "Espresso-soaked ladyfingers, mascarpone, cocoa",
      },
      {
        name: "Cannoli",
        price: 9.0,
        description:
          "Crisp shells, sweet ricotta, pistachio",
      },
      {
        name: "Affogato",
        price: 8.0,
        description:
          "Vanilla gelato, hot espresso",
      },
      {
        name: "Chocolate Zeppole",
        price: 9.0,
        description:
          "Ricotta doughnuts, powdered sugar, Nutella dip",
      },
      {
        name: "Seasonal Gelato",
        price: 8.0,
        description:
          "Chef's rotating flavors",
      },
      {
        name: "Italian Cheesecake",
        price: 10.0,
        description:
          "Ricotta style, berry compote",
      },
    ],
  },
];
