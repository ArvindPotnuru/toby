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
        items: [
          { name: "Minestrone Soup", price: 8.0 },
          { name: "Tomato Soup", price: 8.0 },
        ],
      },
      {
        title: "Salads",
        items: [
          { name: "Garden Salad", price: 8.0 },
          {
            name: "Caesar Salad",
            price: 10.0,
            description:
              "Crisp romaine lettuce and Parmesan cheese tossed in a classic Caesar dressing.",
          },
          {
            name: "Grilled Chicken Salad",
            price: 14.0,
            description:
              "Grilled chicken with fresh herbs and your choice of dressing.",
          },
        ],
      },
    ],
  },
  {
    id: "appetizers",
    title: "Appetizers",
    items: [
      {
        name: "Fried Onion Rings",
        price: 8.0,
        description:
          "Onion rings battered with chickpea flour and served with mayonnaise or your choice of hot sauce.",
      },
      {
        name: "Mozzarella Sticks",
        price: 9.0,
        description:
          "Breaded cheese sticks, lightly fried and served with marinara sauce.",
      },
      {
        name: "Vegetable Spring Rolls",
        price: 9.0,
        description:
          "House-made vegetable spring rolls served with special sauce.",
      },
      {
        name: "Eggplant Rollatini",
        price: 14.0,
        description:
          "Fried eggplant filled with ricotta cheese, spinach, and fresh herbs, served over mozzarella cheese.",
      },
      { name: "Garlic Shrimp", price: 14.0 },
      {
        name: "Shrimp Cocktail",
        price: 14.0,
        description:
          "Black tiger shrimp served with fresh lime and classic cocktail sauce.",
      },
      {
        name: "Chicken Dumplings",
        price: 10.0,
        description:
          "House-made chicken dumplings served with special sauce.",
      },
      {
        name: "Chicken Fingers",
        price: 10.0,
        description:
          "Breaded chicken breast fingers served with special sauce.",
      },
      {
        name: "Chicken Wings",
        price: 10.0,
        description:
          "Twelve chicken wings prepared with a balanced blend of spices and served with carrot and celery.",
      },
      {
        name: "Chicken Tacos",
        price: 12.0,
        description:
          "House-made soft tortillas filled with sautéed chicken, cheese, tomato, onions, jalapeño, and cilantro. Served with lemon and house-made salsa.",
      },
      {
        name: "Fried Shrimp Basket",
        price: 15.0,
        description:
          "Breaded black tiger shrimp served with marinara sauce, celery, and carrot.",
      },
      {
        name: "Fish Cake",
        price: 15.0,
        description:
          "House-made salmon cake sautéed with butter and served with tartar sauce and celery.",
      },
    ],
  },
  {
    id: "mains",
    title: "Main Dishes",
    items: [
      {
        name: "Cheese Ravioli",
        price: 18.0,
        description:
          "House-made cheese ravioli with fresh herbs and a delicate homemade sauce. Served with garlic bread.",
      },
      {
        name: "Spinach Cheese Garlic Ravioli",
        price: 18.0,
        description:
          "House-made ravioli served with sautéed spinach and garlic bread.",
      },
      { name: "Eggplant Parmigiano", price: 20.0 },
      {
        name: "Meatball Spaghetti",
        price: 18.0,
        description:
          "House-made meatballs served over spaghetti with homemade marinara sauce, mozzarella cheese, and fresh basil.",
      },
      {
        name: "Lobster Ravioli",
        price: 24.0,
        description:
          "House-made ravioli served with roasted pepper over a bed of spinach, finished with special sauce and served with garlic bread.",
      },
      {
        name: "Shrimp Scampi",
        price: 24.0,
        description:
          "Black tiger shrimp sautéed with garlic in olive oil, served with lemon in a white cheese sauce over pasta.",
      },
      {
        name: "Grilled Salmon",
        price: 26.0,
        description:
          "Fresh salmon fillet grilled with basil, cilantro, lemon, and fresh herbs. Served with vegetables and rice.",
      },
      {
        name: "Lamb Shank",
        price: 26.0,
        description:
          "Slow-cooked lamb shank served with special sauce, rice, and sautéed vegetables.",
      },
      {
        name: "Roast Chicken With Rice And Vegetables",
        price: 18.0,
        description:
          "Roasted chicken served with rice and vegetables in special sauce.",
      },
      { name: "Chicken Parmigiano / Marsala", price: 20.0 },
      {
        name: "Grilled Chicken Breast",
        price: 18.0,
        description:
          "Grilled chicken breast seasoned with house spices and served with vegetables and rice.",
      },
      {
        name: "Lamb Rack",
        price: 28.0,
        description:
          "Fresh lamb rack grilled with garlic flavor and served with spinach, homemade sauce, rice, and vegetables.",
      },
    ],
  },
  {
    id: "rice-bowls",
    title: "Rice Bowls",
    items: [
      {
        name: "Vegetable Rice Bowl",
        price: 17.0,
        description:
          "Creamy vegetables served with rice pilaf and special sauce.",
      },
      {
        name: "Chicken Rice Bowl",
        price: 18.0,
        description:
          "Chicken served over rice pilaf with vegetables and special sauce.",
      },
      {
        name: "Fried Chicken With Beans And Rice",
        price: 18.0,
        description:
          "Breaded chicken served with chickpeas and rice pilaf.",
      },
      {
        name: "Lamb Rice Bowl",
        price: 20.0,
        description:
          "Lamb cooked with peppers and special sauce, served over rice with fresh cilantro.",
      },
      {
        name: "Grilled Chicken Rice Bowl",
        price: 18.0,
        description:
          "Grilled chicken served over rice pilaf with fresh herbs, special sauce, and cucumber salad.",
      },
      {
        name: "West Indies Goat",
        price: 24.0,
        description:
          "Goat cooked to tenderness and served with creamy spinach, rice, and pita bread.",
      },
    ],
  },
  {
    id: "sandwiches-burgers",
    title: "Sandwiches & Burgers",
    items: [
      {
        name: "Veggie Burger",
        price: 14.0,
        description:
          "House-made vegetable patty with tomato, lettuce, and onion. Served with fries.",
      },
      {
        name: "Cheese Burger",
        price: 14.0,
        description:
          "Cheese burger with tomato, lettuce, and onion. Served with fries.",
      },
      {
        name: "Classic Hamburger",
        price: 16.0,
        description:
          "House-made patty with lettuce, tomato, and onion. Served with fries.",
      },
      {
        name: "Chicken Sandwich",
        price: 16.0,
        description:
          "Marinated chicken with lettuce and tomato, served with fries.",
      },
    ],
  },
  {
    id: "side-orders",
    title: "Side Orders",
    items: [
      { name: "Creamy Spinach", price: 8.0 },
      { name: "Garbanzo Beans", price: 6.0 },
      { name: "Sautéed Broccoli", price: 7.0 },
      { name: "Fries", price: 5.0 },
      { name: "Macaroni Salad", price: 5.0 },
      { name: "Coleslaw", price: 5.0 },
      { name: "Rice Pilaf", price: 6.0 },
    ],
  },
  {
    id: "pizza",
    title: "Pizza",
    note: "Any extra toppings — $2",
    items: [
      { name: "Cheese Pizza", price: 8.0 },
      { name: "Garlic Pizza", price: 10.0 },
    ],
  },
  {
    id: "kids",
    title: "Kids Menu",
    note: "All kids menu items include a choice of drink, choice of side, and ice cream. Drink choices include juice, lemonade, milk, orange juice, apple juice, cranberry juice, and pineapple juice. Side choices include French fries, mashed potatoes, and fresh fruit.",
    items: [
      { name: "Cheese Sticks", price: 7.99 },
      { name: "Cheese Pizza", price: 7.99 },
      { name: "Mac & Cheese", price: 7.99 },
      { name: "Chicken Nuggets", price: 7.99 },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    items: [
      {
        name: "Soda Choice",
        price: 3.0,
        description: "Coke, Diet Coke, Zero Coke, Sprite, and Ginger Ale",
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
      { name: "Cheesecake", price: 7.0 },
      { name: "Key Lime Pie", price: 7.0 },
      { name: "Rice Pudding", price: 6.0 },
    ],
  },
];
