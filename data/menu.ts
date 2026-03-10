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
    id: "soup",
    title: "Soup",
    items: [
      {
        name: "Tomato Soup",
        price: 8.0,
        description:
          "A refreshing tomato soup subtly flavored with fresh herbs & spices",
      },
    ],
  },
  {
    id: "appetizers",
    title: "Appetizers",
    subsections: [
      {
        title: "Vegetarian",
        items: [
          {
            name: "Crispy Samosa",
            price: 7.0,
            description:
              "Crispy hand stuffed dumplings filled with potatoes, peas and cashews",
          },
          {
            name: "Palak Tikki",
            price: 7.0,
            description:
              "Delicate spinach and potato patties seasoned with aromatic spices, served golden crisp",
          },
          {
            name: "Crispy Fried Eggplant, Potato & Cauliflower",
            price: 7.0,
            description:
              "A savory medley of vegetables lightly spiced and deep fried to perfection",
          },
          {
            name: "Samosa Chaat",
            price: 10.0,
            description:
              "Crushed samosas topped with chickpeas, yogurt, chutneys and aromatic spices",
          },
          {
            name: "Papdi Chaat",
            price: 9.0,
            description:
              "A light, refreshing mixture of crisps, potatoes & chickpeas in a tamarind sauce",
          },
          {
            name: "Grilled Paneer",
            price: 11.0,
            description:
              "An exotic Indian flavored homemade cottage cheese kabob grilled in the clay oven",
          },
          {
            name: "Achari Masala Mushroom",
            price: 10.0,
            description:
              "Mushrooms marinated in spicy pickling seasonings & roasted in the clay oven",
          },
        ],
      },
      {
        title: "Non-Vegetarian",
        items: [
          {
            name: "Spiced Fish Cake",
            price: 11.0,
            description:
              "Tender flaked fish blended with aromatic spices, gently pan-fried until golden",
          },
          {
            name: "Chicken Pakoda",
            price: 9.0,
            description:
              "Delicately deep-fried chicken breast with mild spices served with a special house sauce",
          },
          {
            name: "Crab Masala",
            price: 11.0,
            description:
              "Tender, fresh flaked crab meat gently cooked with onions, tomato & coriander leaves",
          },
          {
            name: "Machli Ke Tikke",
            price: 12.0,
            description:
              "Cubes of fish fillet marinated in yogurt & spices with a subtle flavor of ajwan & cinnamon (3 pc)",
          },
          {
            name: "Tandoori Prawns",
            price: 12.0,
            description:
              "King prawns marinated in yogurt, ginger & mace, cooked in the clay oven (4 pc)",
          },
          {
            name: "Atish Kebabs",
            price: 11.0,
            description:
              "Skewered rolls of tender, spiced ground lamb, cooked in the clay oven",
          },
          {
            name: "Haryali Murgh",
            price: 10.0,
            description:
              "Boneless pieces of chicken marinated in mint & coriander, cooked in the tandoor",
          },
          {
            name: "Stuffed Eggplant with Lamb",
            price: 14.0,
            description:
              "Baby eggplant stuffed with spiced ground lamb, slow cooked to perfection",
          },
          {
            name: "Murgh Malai Kebabs",
            price: 11.0,
            description:
              "Boneless chicken breast marinated in ginger & garlic, flavored with cardamom & cinnamon",
          },
          {
            name: "Cocktail Seekh Kebab",
            price: 12.0,
            description:
              "Skewered rolls of tender, spiced ground meat cooked in the clay oven",
          },
          {
            name: "Chicken Wings",
            price: 8.0,
            description:
              "Tender chicken wings marinated in Indian spices and roasted until crispy",
          },
          {
            name: "Fried Shrimp Basket",
            price: 14.0,
            description:
              "Jumbo shrimp lightly battered and fried to golden perfection with house dipping sauce",
          },
        ],
      },
    ],
  },
  {
    id: "chicken",
    title: "Murgh (Chicken) Entrees",
    items: [
      {
        name: "Chicken Makhani",
        price: 20.0,
        description:
          "Tender morsels of chicken roasted in the clay oven and tossed in a rich creamy spiced tomato sauce",
      },
      {
        name: "Chicken Tikka Masala",
        price: 20.0,
        description:
          "The most popular Indian dish, cooked in a mildly spiced tomato onion gravy with peppers and cilantro",
      },
      {
        name: "Methhi Masala Murgh",
        price: 18.0,
        description:
          "Boneless chicken cooked with fenugreek leaves and aromatic spices",
      },
      {
        name: "Murgh Korma",
        price: 20.0,
        description:
          "Tender chicken in a silky creamy sauce flavored with cardamom, dried fruits and nuts",
      },
      {
        name: "Murgh Tariwala",
        price: 18.0,
        description:
          "A tangy chicken curry cooked in a light sauce with freshly ground spices",
      },
      {
        name: "Saagwala Chicken",
        price: 18.0,
        description:
          "Boneless pieces of chicken sauteed with sweet spinach and enhanced with aromatic spices",
      },
      {
        name: "Murgh Kadai",
        price: 18.0,
        description:
          "Chicken sauteed in an Indian wok with hot green peppers and blend of spices",
      },
      {
        name: "Chicken Vindaloo",
        price: 18.0,
        description:
          "Famously hot spiced pieces of tender chicken cooked with potatoes in a tangy sauce",
      },
      {
        name: "Rajasthani Murgh Masala",
        price: 20.0,
        description:
          "A specialty from our Chef's hometown — boneless chicken cooked in a fiery sauce with peanuts and cilantro",
      },
    ],
  },
  {
    id: "seafood",
    title: "Seafood Specialties",
    items: [
      {
        name: "Rajasthani Fish Curry",
        price: 20.0,
        description:
          "Fish fillet marinated in a coconut pepper sauce, simmered over slow fire, garnished with fried green chilies",
      },
      {
        name: "Fish Jalpari",
        price: 20.0,
        description:
          "Fish fillet marinated in a coconut pepper sauce, simmered over slow fire, garnished with cilantro",
      },
      {
        name: "Shrimp Bhuna Masala",
        price: 20.0,
        description:
          "Shrimp tossed in an Indian wok with freshly ground spices and herbs",
      },
      {
        name: "Shrimp Korma",
        price: 21.0,
        description:
          "Shrimp cooked in the Chef's special creamy korma sauce with fresh cilantro leaves",
      },
      {
        name: "Goan Fish Curry",
        price: 21.0,
        description:
          "Fish cooked in a tangy coconut and tamarind sauce, a coastal specialty",
      },
      {
        name: "Shrimp Vindaloo",
        price: 20.0,
        description:
          "Jumbo shrimp cooked in a fiery sauce with potatoes and garnished with ginger and cilantro",
      },
    ],
  },
  {
    id: "lamb-goat",
    title: "Lamb & Goat Entrees",
    items: [
      {
        name: "Nawabi Lamb R. Josh",
        price: 22.0,
        description:
          "A classic Kashmiri lamb curry cooked with aromatic spices in a rich, flavorful sauce",
      },
      {
        name: "Lamb Masala",
        price: 22.0,
        description:
          "Tender chunks of lamb cooked in a special masala sauce with onions, tomatoes and spices",
      },
      {
        name: "Lamb Vindaloo",
        price: 22.0,
        description:
          "The fiery hot dish from Goa made with succulent lamb in a tangy sauce",
      },
      {
        name: "Saagwala Lamb",
        price: 22.0,
        description:
          "Tender pieces of lamb sauteed with fresh spinach — a Northern Indian specialty",
      },
      {
        name: "Lamb Kadai",
        price: 22.0,
        description:
          "Succulent chunks of lamb tossed in an Indian wok with bell peppers, red chilies and ginger",
      },
      {
        name: "Shahi Lamb Korma",
        price: 23.0,
        description:
          "Tender chunks of lamb cooked in a special silky korma sauce, garnished with dried fruits and nuts",
      },
      {
        name: "Lal Mass (Goat)",
        price: 23.0,
        description:
          "Specialty of Rajasthan — goat cooked in a special tangy sauce garnished with ginger and cilantro",
      },
      {
        name: "Goat Masaledar",
        price: 22.0,
        description:
          "Fresh cut goat with bone cooked over a slow fire with ginger, peppers, garnished with cilantro",
      },
      {
        name: "Chutpata Goat",
        price: 22.0,
        description:
          "Tender goat with bone cooked in a pickling sauce reduction, garnished with cilantro and fried green chilies",
      },
      {
        name: "Goat Tariwala",
        price: 22.0,
        description:
          "Goat with bone cooked in a light curry sauce with freshly ground spices and cilantro",
      },
      {
        name: "Keema Matar Masala",
        price: 23.0,
        description:
          "Spiced ground meat cooked with tender green peas in a savory curry sauce",
      },
    ],
  },
  {
    id: "vegetarian",
    title: "Vegetarian Entrees",
    items: [
      {
        name: "Navratan Korma",
        price: 16.0,
        description:
          "Mixed vegetables cooked to tenderness in a creamy sauce with dried nuts and sliced almonds",
      },
      {
        name: "Palak Paneer",
        price: 16.0,
        description:
          "Homemade cottage cheese cooked with sweet tender spinach, garnished with ginger and cilantro",
      },
      {
        name: "Mixed Vegetable Curry",
        price: 15.0,
        description:
          "Fresh seasonal vegetables cooked with onions, tomatoes, bell peppers and freshly ground spices",
      },
      {
        name: "Masala Chana",
        price: 15.0,
        description:
          "Chickpeas cooked with onions, garlic, ginger and spices, garnished with fresh cilantro",
      },
      {
        name: "Gobi Ki Subzi",
        price: 15.0,
        description:
          "Diced sweet cauliflower gently cooked with onions, tomatoes and freshly ground spices",
      },
      {
        name: "Dum Bhindi",
        price: 16.0,
        description:
          "Fresh crispy okra slow-cooked with onions and spices, sprinkled with fresh cilantro",
      },
      {
        name: "Paneer Butter Masala",
        price: 18.0,
        description:
          "Tender cubes of homemade cottage cheese cooked in a rich creamy tomato sauce",
      },
      {
        name: "Kadai Paneer",
        price: 18.0,
        description:
          "A semi-dry and colorful dish of homemade cottage cheese cooked in an Indian wok with green bell peppers",
      },
      {
        name: "Chutpata Bharta",
        price: 16.0,
        description:
          "Butter baked and ground eggplant lightly sauteed with onion, tomatoes and aromatic spices",
      },
      {
        name: "Malai Kofta",
        price: 18.0,
        description:
          "Sweet and tender vegetable cottage cheese balls cooked in a mild tomato and onion sauce",
      },
      {
        name: "Saag Sarson Ka",
        price: 16.0,
        description:
          "Mustard greens cooked Punjabi style and garnished with ginger and cilantro",
      },
      {
        name: "Dal Tarka",
        price: 16.0,
        description:
          "A colorful melange of lentils cooked with cumin seeds, garlic and fresh chopped cilantro leaves",
      },
      {
        name: "Dal Makhani",
        price: 16.0,
        description:
          "Soft black lentils harmoniously combined with tomatoes, ginger, garlic and simmered overnight, flavored with butter",
      },
      {
        name: "Mughlai Paneer Korma",
        price: 18.0,
        description:
          "Homemade cottage cheese in a silky creamy sauce flavored with cardamom, dried fruits and nuts",
      },
      {
        name: "Aloo Tariwalla",
        price: 15.0,
        description:
          "Savory potatoes cooked in a light curry sauce with cumin seeds, onion, tomatoes and ginger",
      },
    ],
  },
  {
    id: "vegan",
    title: "Vegan Dishes",
    items: [
      {
        name: "Subzi A Tarkari",
        price: 15.0,
        description:
          "Fresh seasonal vegetables cooked in a light, aromatic curry with traditional spices",
      },
      {
        name: "Punjabi Choley",
        price: 15.0,
        description:
          "Chickpeas cooked Punjabi style with onions, tomatoes and traditional spices",
      },
      {
        name: "Gobi Ki Subzi",
        price: 15.0,
        description:
          "Diced sweet cauliflower gently cooked with onions, tomatoes and freshly ground spices",
      },
      {
        name: "Chutpata Bharta",
        price: 16.0,
        description:
          "Butter baked and ground eggplant lightly sauteed with onion, tomatoes and aromatic spices",
      },
      {
        name: "Grilled Vegetables",
        price: 18.0,
        description:
          "Our special tandoori of hand selected vegetables served hot on a bed of greens",
      },
      {
        name: "Tarka Dal",
        price: 15.0,
        description:
          "Lentils tempered with cumin seeds, garlic, and fresh chopped cilantro leaves",
      },
      {
        name: "Aloo Zeera Masala",
        price: 15.0,
        description:
          "Savory potatoes with cumin seeds, onion, tomatoes and ginger, garnished with cilantro",
      },
      {
        name: "Tari Wala Aloo",
        price: 15.0,
        description:
          "Potatoes cooked in a light curry sauce with cumin, tomatoes and aromatic spices",
      },
      {
        name: "Achari Bhindi",
        price: 16.0,
        description:
          "Fresh okra cooked in pickle seasoning with tangy spices and garnished with cilantro",
      },
    ],
  },
  {
    id: "tandoori",
    title: "Tandoori Specialties",
    note: "All tandoori entrees served with aromatic basmati rice",
    items: [
      {
        name: "Chicken Tandoori",
        price: 18.0,
        description:
          "Half chicken marinated with yogurt and spices, roasted until tender in the clay oven",
      },
      {
        name: "Grilled Salmon Tandoori",
        price: 24.0,
        description:
          "Sweet fillet of salmon spiced and flavored with special sauces, cooked in the tandoor",
      },
      {
        name: "Malai Kebabs",
        price: 18.0,
        description:
          "A larger portion of our tender boneless chicken breast marinated in ginger, garlic, cinnamon and cardamom",
      },
      {
        name: "Grilled Chicken Tikka",
        price: 17.0,
        description:
          "Boneless morsels of chicken marinated in yogurt and spices, roasted in the clay oven",
      },
      {
        name: "Adraki Lamb Chops",
        price: 30.0,
        description:
          "Tender lamb chops marinated in fresh ginger & garlic, cooked in the tandoor",
      },
      {
        name: "Raan A Nawab",
        price: 32.0,
        description:
          "Leg of lamb delicately marinated in rum, cinnamon & aromatic spices, slow roasted",
      },
      {
        name: "Jafrani Prawns Tandoori",
        price: 24.0,
        description:
          "Jumbo prawns marinated in traditional style and cooked in the clay oven",
      },
      {
        name: "Grilled Lamb Seekh",
        price: 18.0,
        description:
          "Skewered rolls of tender, spiced ground lamb, cooked in the clay oven",
      },
      {
        name: "Mixed Grill",
        price: "35 / 50",
        description:
          "A grand selection of our finest tandoor-cooked meats and kebabs (Small / Large)",
      },
    ],
  },
  {
    id: "rice",
    title: "Rice",
    items: [
      {
        name: "Basmati Rice",
        price: 7.0,
        description:
          "Naturally aromatic long grain rice, cooked with the chef's special touch",
      },
      {
        name: "Lemon Rice",
        price: 8.0,
        description:
          "Basmati rice sauteed with mustard seeds and flavored with turmeric and lemon",
      },
      {
        name: "Special Pulav Rice",
        price: 10.0,
        description:
          "Fragrant basmati rice sauteed with aromatic spices and herbs",
      },
      {
        name: "Kashmiri Pulav",
        price: 10.0,
        description:
          "Fragrant saffron flavored basmati rice cooked with sweet, dried fruits",
      },
      {
        name: "Vegetable Biryani",
        price: 18.0,
        description:
          "Basmati rice cooked with tender seasonal vegetables, served with cool raita",
      },
      {
        name: "Chicken Biryani",
        price: 20.0,
        description:
          "Aromatic basmati rice slow cooked with special spices and chicken, garnished with saffron and mint",
      },
      {
        name: "Lamb Biryani",
        price: 24.0,
        description:
          "Aromatic basmati rice slow cooked with tender lamb, special spices, served with raita",
      },
      {
        name: "Mutton Biryani",
        price: 24.0,
        description:
          "Aromatic basmati rice slow cooked with special spices and tender mutton, served with raita",
      },
      {
        name: "Shrimp Biryani",
        price: 20.0,
        description:
          "Aromatic basmati rice slow cooked with jumbo shrimp and special spices, served with raita",
      },
      {
        name: "House Special Mix Biryani",
        price: 24.0,
        description:
          "Our signature biryani with a mix of meats and special spices, served with raita",
      },
    ],
  },
  {
    id: "breads",
    title: "Breads",
    items: [
      {
        name: "Naan",
        price: 4.0,
        description: "A crispy white flour bread baked in our tandoor",
      },
      {
        name: "Garlic Naan",
        price: 6.0,
        description:
          "Our crispy white flour bread baked in our tandoor and topped with garlic",
      },
      {
        name: "Chilli Garlic Naan",
        price: 6.0,
        description: "Our crispy naan topped with garlic and green chilies",
      },
      {
        name: "Onion Kulcha",
        price: 5.0,
        description: "Soft onion stuffed flat bread from our tandoor",
      },
      {
        name: "Tandoori Paratha",
        price: 5.0,
        description:
          "Multilayered whole wheat bread baked in our tandoor",
      },
      {
        name: "Jalebi Paratha",
        price: 5.0,
        description:
          "A multilayered white flour flat bread baked in our tandoor",
      },
      {
        name: "Puri",
        price: 4.0,
        description: "Deep-fried whole wheat puffed bread",
      },
      {
        name: "Aloo Paratha",
        price: 5.0,
        description:
          "A rich potato stuffed flat bread baked in our tandoor",
      },
      {
        name: "Kashmiri Naan",
        price: 6.0,
        description:
          "Sweet naan stuffed with dried fruits and nuts, baked in our tandoor",
      },
      {
        name: "Keema Naan",
        price: 6.0,
        description:
          "Naan stuffed with spiced ground meat, baked in our tandoor",
      },
      {
        name: "Spicy Chicken Naan",
        price: 6.0,
        description:
          "Naan stuffed with spiced chicken, baked in our tandoor",
      },
      {
        name: "Bread Basket",
        price: 12.0,
        description:
          "A combination of house favorites — naan, kulcha and paratha",
      },
    ],
  },
  {
    id: "sides",
    title: "Sides & Accompaniments",
    items: [
      {
        name: "Raita",
        price: 5.0,
        description:
          "A cool yogurt sauce made with cucumber, roasted cumin, garnished with fresh cilantro",
      },
      {
        name: "Papadum",
        price: 2.0,
        description:
          "Crispy baked Indian crackers in masala and plain flavors",
      },
      {
        name: "Mint Chutney",
        price: 2.0,
        description: "Fresh mint and cilantro chutney",
      },
      {
        name: "Achar",
        price: 3.0,
        description: "A spicy hot homemade pickle",
      },
      {
        name: "Fresh Salad",
        price: 8.0,
        description:
          "Garden fresh cucumber and green salad with house dressing",
      },
      {
        name: "Tossed Salad",
        price: 8.0,
        description:
          "Fresh mixed greens tossed with seasonal vegetables",
      },
      {
        name: "Grilled Chicken Salad",
        price: 10.0,
        description:
          "Fresh greens topped with grilled tandoori chicken and house dressing",
      },
    ],
  },
  {
    id: "kids",
    title: "Kids Menu",
    note: "All entrees include choice of a drink and an ice cream",
    items: [
      { name: "French Fries", price: 7.99 },
      { name: "Chicken Nuggets", price: 7.99 },
      { name: "Cheese Sticks", price: 7.99 },
      { name: "Cheese Pizza", price: 7.99 },
      { name: "Mac & Cheese", price: 7.99 },
      { name: "Fruit Salad", price: 7.99 },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    items: [
      { name: "Coffee", price: 3.0 },
      { name: "Choice of Tea", price: 3.0 },
      {
        name: "Lassi Choice",
        price: 8.0,
        description: "Sweet, salted, or mango",
      },
      {
        name: "Soda Choice",
        price: 3.0,
        description: "Coke, Diet Coke, Sprite, Ginger Ale",
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    items: [
      { name: "Choice of Ice Cream", price: 6.0 },
      {
        name: "Kheer",
        price: 5.0,
        description:
          "A cold Indian style rice pudding flavored with cardamom",
      },
      {
        name: "Gulab Jamun",
        price: 6.0,
        description:
          "A light warm pastry made from milk and soaked in honey",
      },
      {
        name: "Rasmalai",
        price: 6.0,
        description:
          "Sweet spongy cottage cheese dumpling flavored with cardamom in a sweet sauce",
      },
      {
        name: "Gajar Halwa",
        price: 6.0,
        description:
          "Traditional warm carrot pudding slow cooked with milk, cardamom and garnished with nuts",
      },
      {
        name: "Kulfi",
        price: 6.0,
        description:
          "Traditional Indian ice cream flavored with cardamom and pistachios",
      },
      {
        name: "Fruit Salad",
        price: 7.0,
      },
    ],
  },
];
