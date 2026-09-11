/**
 * Transcribed verbatim from "Toby Menu NEW - Google Docs.pdf" (page 2) — the
 * bar's own menu is the source of truth.
 *
 * The printed page sets cocktail names and ingredients in small caps. The
 * ingredient lists are reproduced in the upper case the menu uses; the names
 * are stored in the title case they read as, and the styling is left to CSS.
 * Brands, spellings, and punctuation are exactly as printed — including
 * "Michter?... Hardly Know ‘Er", "Suckasunny Sangria", "CURACAO" without a
 * cedilla, and the trailing "CHINOLA" on the spritz line.
 *
 * Prices are printed as plain integers; the currency symbol is added when
 * rendering. Wine shows a glass price and a bottle price, and the menu prints
 * an en dash where a wine is bottle-only — `glass: null` models that. NA
 * products print no ABV, so `abv` is omitted rather than guessed.
 */

/** Which glass the printed menu draws beside each cocktail. */
export type GlassType = "highball" | "coupe" | "rocks" | "wine";

export type Cocktail = {
  name: string;
  glassType: GlassType;
  /** One entry per printed line of ingredients. */
  ingredients: string[];
  /**
   * A line printed directly beneath this drink rather than the section — the
   * spritz builder's NA option. Kept on the drink so it cannot be read as
   * applying to every cocktail.
   */
  note?: string;
};

export type Beer = {
  name: string;
  style: string;
  /** Omitted for the NA products, which print no ABV. */
  abv?: string;
  size: string;
  price: number;
};

export type Wine = {
  name: string;
  /** `null` where the menu prints an en dash — bottle only. */
  glass: number | null;
  bottle: number;
};

/** Every cocktail is the same price, printed once in the section heading. */
export const cocktailPrice = 15;

export const cocktails: Cocktail[] = [
  {
    name: "The Roxbury Rose",
    glassType: "highball",
    ingredients: ["MI CAMPO TEQUILA | ROSEMARY | LIME | GRAPEFRUIT"],
  },
  {
    name: "Hazelnut Night Cap",
    glassType: "coupe",
    ingredients: [
      "VANILLA VODKA | CRATER LAKE HAZELNUT ESPRESSO | COFFEE",
    ],
  },
  {
    name: "Murder Hornet",
    glassType: "rocks",
    ingredients: [
      "BAR HILL GIN | YUZU LIQUEUR | SRIRACHA | HONEY | LEMON",
    ],
  },
  {
    name: "Michter?... Hardly Know ‘Er",
    glassType: "coupe",
    ingredients: [
      "MICHTER’S RYE | AMARENA CHERRY | TRINCHERI ROSSO",
      "ANGOSTURA | CHERRY BITTERS",
    ],
  },
  {
    name: "Empress Of The Lake",
    glassType: "coupe",
    ingredients: [
      "EMPRESS GIN | PINEAPPLE SHRUB | ORANGE CURACAO | LEMON | PROSECCO",
    ],
  },
  {
    name: "The Garden Exchange",
    glassType: "rocks",
    ingredients: [
      "KETEL ONE BOTANICAL CUCUMBER & MINT | ST. GERMAIN | LIME",
    ],
  },
  {
    name: "Suckasunny Sangria",
    glassType: "wine",
    ingredients: [
      "ROSÉ | ORANGE VODKA | PEACH | PINEAPPLE | BLACK CURRANT",
    ],
  },
  {
    name: "Craft Your Spritz",
    glassType: "wine",
    ingredients: [
      "PROSECCO | CLUB SODA | YOUR CHOICE:",
      "CAMPARI | APEROL | LIMONCELLO | ST. GERMAIN",
      "CHINOLA MANGO | CHINOLA PASSION FRUIT | CHINOLA PINEAPPLE | CHINOLA",
    ],
    note: "All Spritzes Can Be Made NA/Without Alcohol",
  },
];

export const draftBeer: Beer[] = [
  { name: "Twin Elephant Whammy", style: "Wheat Ale", abv: "5.8%", size: "16 oz", price: 9 },
  { name: "Czig X Kane", style: "IPA", abv: "7.2%", size: "13 oz", price: 8 },
  { name: "Little House Rare Candy", style: "IPA", abv: "6.4%", size: "16 oz", price: 8 },
  { name: "Brix City Fonio Wave", style: "West Coast Pilsner", abv: "4.9%", size: "16 oz", price: 8 },
  { name: "Allagash White", style: "White Ale", abv: "5.2%", size: "16 oz", price: 7 },
  { name: "Equilibrium Photon", style: "Hazy Pale Ale", abv: "4.8%", size: "13 oz", price: 8 },
  { name: "Kane Head High", style: "IPA", abv: "6.6%", size: "16 oz", price: 8 },
  { name: "Downeast Cider", style: "Unfiltered Cider", abv: "5.1%", size: "16 oz", price: 7 },
  { name: "Guinness", style: "Dry Irish Stout", abv: "4.2%", size: "20 oz", price: 8 },
  { name: "Kona Big Wave", style: "Golden Ale", abv: "4.4%", size: "16 oz", price: 7 },
  { name: "Michelob Ultra", style: "Light Lager", abv: "4.2%", size: "16 oz", price: 6 },
  { name: "Bud Light", style: "Light Lager", abv: "4.2%", size: "16 oz", price: 6 },
  { name: "Stella Artois", style: "Lager", abv: "5.2%", size: "16 oz", price: 7 },
  { name: "Coors Light", style: "Light Lager", abv: "4.2%", size: "16 oz", price: 6 },
  { name: "Miller Lite", style: "Light Lager", abv: "4.2%", size: "16 oz", price: 6 },
  { name: "Yuengling", style: "Amber Lager", abv: "4.5%", size: "16 oz", price: 6 },
];

/**
 * Not printed on the menu. The taps rotate faster than the website does, so
 * the list above is presented as current rather than fixed.
 */
export const draftBeerNote =
  "Ask your server about rotating seasonal beers and what's new on tap.";

export const wine = {
  red: [
    { name: "Bar Dog Cabernet", glass: 10, bottle: 34 },
    { name: "Cypress Merlot", glass: 10, bottle: 34 },
    { name: "Rascal Pinot Noir", glass: 10, bottle: 36 },
    { name: "Frescobaldi Chianti", glass: 10, bottle: 36 },
    { name: "Umani Ronchi Montepulciano", glass: 10, bottle: 34 },
    { name: "Austin Cabernet", glass: null, bottle: 42 },
    { name: "Caymus Cabernet 2023", glass: null, bottle: 115 },
    { name: "Jordan Cabernet", glass: null, bottle: 78 },
    { name: "Ken Wright Pinot Noir", glass: null, bottle: 55 },
    { name: "Flowers Pinot Noir", glass: null, bottle: 78 },
    { name: "Rufino Chianti", glass: null, bottle: 74 },
    { name: "Massolino Barolo", glass: null, bottle: 72 },
    { name: "Prisoner Red Blend", glass: null, bottle: 76 },
    { name: "Duckhorn Merlot", glass: null, bottle: 72 },
  ] as Wine[],
  whiteAndRose: [
    { name: "Man Family Sauvignon Blanc", glass: 10, bottle: 34 },
    { name: "Aqua Di Venus Pinot Grigio", glass: 10, bottle: 34 },
    { name: "Austin Chardonnay", glass: 10, bottle: 42 },
    { name: "Bieler Père & Fils Rosé", glass: 10, bottle: 36 },
    { name: "Botella Chardonnay", glass: null, bottle: 65 },
    { name: "Jacques Dumont Sancerre", glass: null, bottle: 62 },
  ] as Wine[],
  sparkling: [
    { name: "Sana Marina Prosecco", glass: 10, bottle: 34 },
    { name: "Pierre Chavin Zero Sparkling N.A.", glass: 10, bottle: 34 },
  ] as Wine[],
};

export const wineGroups: { title: string; wines: Wine[] }[] = [
  { title: "Red", wines: wine.red },
  { title: "White & Rose", wines: wine.whiteAndRose },
  { title: "Sparkling", wines: wine.sparkling },
];

export const bottlesAndCans: Beer[] = [
  { name: "Twin Elephant Nosh Citra/Strata", style: "IPA", abv: "7.5%", size: "16 oz Can", price: 9 },
  { name: "Other Half Broccoli", style: "DDH Imperial IPA", abv: "7.9%", size: "16 oz Can", price: 10 },
  { name: "Surfside Iced Tea", style: "Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Surfside Lemonade", style: "Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Surfside Half & Half", style: "Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "High Noon Black Cherry", style: "Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "High Noon Pineapple", style: "Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Superlyte Fruit Punch", style: "Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Superlyte Blue Chill", style: "Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Corona Extra Btl", style: "Light Lager", abv: "4.6%", size: "12 oz Bottle", price: 6 },
  { name: "Heineken Btl", style: "Light Lager", abv: "5.0%", size: "12 oz Bottle", price: 6 },
  { name: "Bud Light", style: "Light Lager", abv: "4.2%", size: "12 oz Bottle", price: 5 },
  { name: "Budweiser", style: "Lager", abv: "5.0%", size: "12 oz Bottle", price: 5 },
  { name: "Coors Light", style: "Light Lager", abv: "4.2%", size: "12 oz Bottle", price: 5 },
  { name: "Michelob Ultra", style: "Light Lager", abv: "4.2%", size: "12 oz Bottle", price: 5 },
  { name: "Miller High Life", style: "Lager", abv: "4.6%", size: "12 oz Bottle", price: 5 },
  { name: "Miller Lite", style: "Light Lager", abv: "4.2%", size: "12 oz Bottle", price: 5 },
  { name: "Blue Moon", style: "White Ale", abv: "5.4%", size: "12 oz Bottle", price: 6 },
  // The three NA products print no ABV on the menu; none is invented.
  { name: "Guinness 0.0", style: "NA Stout", size: "14.9 oz Can", price: 7 },
  { name: "Fat Orange Cat Free Kittens NA", style: "NA IPA", size: "12 oz Bottle", price: 5 },
  { name: "Heineken 0.0 Btl", style: "NA Lager", size: "12 oz Bottle", price: 5 },
];

/** Section ids, shared by the page and its in-page navigation. */
export const barSections = [
  { id: "cocktails", title: "COCKTAILS" },
  { id: "draft-beer", title: "DRAFT BEER" },
  { id: "wine", title: "WINE" },
  { id: "bottles-cans", title: "BOTTLES + CANS" },
];
