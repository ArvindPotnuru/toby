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
    id: "soups-salads",
    title: "Soups & Salads",
    subsections: [
      {
        title: "Soups",
        items: [{ name: "Tomato Soup", price: 1.0 }],
      },
      {
        title: "Salads",
        items: [
          { name: "Garden Salad", price: 8.0 },
          { name: "Caesar Salad", price: 10.0 },
          { name: "Grilled Chicken Salad", price: 14.0 },
        ],
      },
    ],
  },
  {
    id: "appetizers",
    title: "Appetizers",
    items: [
      { name: "Garlic Shrimp", price: 14.0 },
      { name: "Lobster Kaboom Shrimp", price: 14.0 },
      { name: "Chicken Dumplings", price: 10.0 },
      { name: "Chicken Fingers", price: 10.0 },
      { name: "Shrimp Cocktail", price: 14.0 },
      { name: "Clam Rollatini", price: 14.0 },
      { name: "Fried Onion Rings", price: 8.0 },
      { name: "Chicken Wings", price: 10.0, description: "12 piece" },
      { name: "Chicken Tacos", price: 12.0 },
      { name: "Mozzarella Sticks", price: 9.0 },
      { name: "Vegetable Spring Rolls", price: 9.0 },
      { name: "Fried Shrimp Basket", price: 15.0 },
      { name: "Fish Cake", price: 15.0, description: "With tartar sauce" },
    ],
  },
  {
    id: "mains",
    title: "Main Dishes",
    items: [
      { name: "Meatball Spaghetti", price: 18.0 },
      { name: "Lobster Ravioli", price: 24.0 },
      { name: "Shrimp Scampi", price: 24.0 },
      { name: "Chicken Dellicasa", price: 22.0 },
      { name: "Grilled Salmon", price: 26.0 },
      { name: "Lamb Shank", price: 26.0 },
      { name: "Roast Chicken with Rice and Vegetables", price: 18.0 },
      { name: "Cheese Ravioli", price: 18.0 },
      { name: "Spinach Cheese Garlic Ravioli", price: 18.0 },
      { name: "Eggplant Parmigiano", price: 20.0 },
      { name: "Chicken Parmigiano / Marsala", price: 20.0 },
      { name: "Grilled Chicken Breast", price: 18.0, description: "With vegetables" },
      { name: "Lamb Rack", price: 26.0, description: "With vegetables and rice" },
    ],
  },
  {
    id: "rice-bowls",
    title: "Rice Bowls",
    items: [
      { name: "Chicken Rice Bowl", price: 18.0 },
      { name: "Vegetable Rice Bowl", price: 17.0 },
      { name: "Fried Chicken with Beans and Rice", price: 18.0 },
      { name: "Lamb Rice Bowl", price: 20.0 },
      { name: "Grilled Chicken Rice Bowl", price: 18.0 },
      { name: "West Indies Goat", price: 20.0, description: "With roti, salad, and rice" },
    ],
  },
  {
    id: "sandwiches-burgers",
    title: "Sandwiches & Burgers",
    items: [
      { name: "Classic Hamburger with Fries", price: 16.0 },
      { name: "Chicken Sandwich", price: 16.0, description: "With fries" },
      { name: "Veggie Hamburger", price: 15.0, description: "With fries and cheese" },
      { name: "Cheeseburger", price: 14.0 },
    ],
  },
  {
    id: "side-orders",
    title: "Side Orders",
    items: [
      { name: "Creamy Spinach", price: 8.0 },
      { name: "Baked Beans", price: 6.0 },
      { name: "Sauteed Broccoli", price: 5.0 },
      { name: "Macaroni Salad", price: 5.0 },
      { name: "Coleslaw", price: 5.0 },
      { name: "Rice Pilaf", price: 6.0 },
    ],
  },
  {
    id: "pizza",
    title: "Pizza",
    note: "Any extra toppings $2 each",
    items: [
      { name: "Cheese Plain Pizza", price: "8 / 16", description: "Small / Large" },
      { name: "Garlic Pizza", price: "10 / 18", description: "Small / Large" },
    ],
  },
  {
    id: "kids",
    title: "Kids Menu",
    note: "All kids menu items include a choice of drink and ice cream. Drink choices include juice, lemonade, or milk. Juice choices include orange, apple, cranberry, or pineapple.",
    items: [
      { name: "Chicken Nuggets", price: 7.99 },
      { name: "Cheese Sticks", price: 7.99 },
      { name: "Cheese Pizza", price: 7.99 },
      { name: "Mac & Cheese", price: 7.99 },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    items: [
      {
        name: "Soda Choice",
        price: 3.0,
        description: "Coke, Diet Coke, Zero Coke, Sprite, Ginger Ale",
      },
      { name: "Iced Tea / Lemonade", price: 3.0 },
      { name: "Juice", price: 5.0 },
      { name: "Tea", price: 3.0 },
      { name: "Coffee / Decaf", price: 3.0 },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    items: [
      { name: "Ice Cream", price: 6.0 },
      { name: "Cheese Cake", price: 7.0 },
    ],
  },
];
