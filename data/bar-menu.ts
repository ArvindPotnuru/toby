/**
 * Transcribed verbatim from "Oct-15-Toby Menu NEW - Google Docs.pdf" (pages 3
 * and 4) — the bar's own menu is the source of truth.
 *
 * The printed page sets cocktail names and ingredients in small caps. The
 * ingredient lists are reproduced in the upper case the menu uses; the names
 * are stored in the title case they read as, and the styling is left to CSS.
 * Brands, spellings, and punctuation are exactly as printed — including
 * "Michter?... Hardly Know ‘Er", "Suckasunny Sangria", "CURACAO" without a
 * cedilla while the red sangria prints "CURAÇAO" with one.
 *
 * Prices are printed as plain integers; the currency symbol is added when
 * rendering. Wine shows a glass price and a bottle price, and the menu prints
 * an en dash where a wine is bottle-only — `glass: null` models that.
 *
 * This menu prints a home town beside every beer and a region beneath every
 * wine, so both carry that detail. A few beers are given no town and the
 * canned cocktails none at all, which is why `location` is optional.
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
  /**
   * Where the brewery is, as the menu prints it beside the style. Omitted for
   * the handful the menu gives no town for — Corona Extra, the Sierra Nevada
   * Trail Pass line, and the canned cocktails.
   */
  location?: string;
  /**
   * Who brewed it, for the beers whose name does not already say. Every other
   * entry leads with its brewery — "Kane Head High", "Allagash White" — so
   * only a house-branded beer needs this. Shown in the same line as
   * `location`, which it replaces, rather than adding a row of its own.
   */
  brewery?: string;
  size: string;
  price: number;
};

export type Wine = {
  name: string;
  /** Where the wine comes from, as the menu prints it beneath the name. */
  region: string;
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
      "VANILLA VODKA | CRATER LAKE HAZELNUT ESPRESSO | ESPRESSO",
    ],
  },
  {
    name: "Murder Hornet",
    glassType: "rocks",
    ingredients: [
      "BARR HILL GIN | YUZU LIQUEUR | SRIRACHA | HONEY | LEMON",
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
    name: "Empress of the Lake",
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
    // Two versions under one heading and one price, as the menu prints them.
    // "CURAÇAO" carries the cedilla here; Empress Of The Lake above prints
    // "CURACAO" without one. Both are reproduced as printed.
    ingredients: [
      "ROSÉ SANGRIA: ROSÉ | ORANGE VODKA | PEACH | PINEAPPLE | BLACK CURRANT",
      "RED SANGRIA: CHIANTI | ORANGE CURAÇAO | PEACH | APPLE | CRANBERRY",
    ],
  },
  {
    name: "Craft Your Spritz",
    glassType: "wine",
    ingredients: [
      "PROSECCO | CLUB SODA | YOUR CHOICE:",
      "CAMPARI | APEROL | LIMONCELLO | ST. GERMAIN",
      "CHINOLA: MANGO | PASSION FRUIT | PINEAPPLE | GUAVA",
    ],
    note: "All Spritzes Can Be Made NA/Without Alcohol",
  },
];

export const draftBeer: Beer[] = [
  { name: "Toby Amber Ale", style: "Amber Ale", abv: "5.2%", brewery: "Czig Meister Brewing", size: "16 oz", price: 7 },
  { name: "Other Half Green City", style: "IPA", abv: "7.0%", location: "Brooklyn, NY", size: "13 oz", price: 8 },
  { name: "Brix City Ciao Bella", style: "Italian Pilsner", abv: "5.25%", location: "Little Ferry, NJ", size: "16 oz", price: 8 },
  { name: "Allagash White", style: "White Ale", abv: "5.2%", location: "Portland, ME", size: "16 oz", price: 7 },
  { name: "Autodidact Daylily", style: "Hazy Pale Ale", abv: "5.8%", location: "Morris Plains, NJ", size: "16 oz", price: 8 },
  { name: "Equilibrium eMCee", style: "IPA", abv: "6%", location: "Middletown, NY", size: "16 oz", price: 9 },
  { name: "Fat Orange Cat Bavarian Kittens", style: "Märzen", abv: "5.5%", location: "North Haven, CT", size: "16 oz", price: 8 },
  { name: "Czig Meister Deep Sea Fissure", style: "NEIPA", abv: "7.1%", location: "Hackettstown, NJ", size: "13 oz", price: 8 },
  { name: "Kane Head High", style: "IPA", abv: "6.6%", location: "Ocean Township, NJ", size: "16 oz", price: 8 },
  { name: "Downeast Original", style: "Unfiltered Cider", abv: "5.1%", location: "Boston, MA", size: "16 oz", price: 7 },
  { name: "Guinness", style: "Dry Irish Stout", abv: "4.2%", location: "Dublin, Ireland", size: "20 oz", price: 8 },
  { name: "Kona Big Wave", style: "Golden Ale", abv: "4.4%", location: "Kailua-Kona, HI", size: "16 oz", price: 7 },
  { name: "Michelob Ultra", style: "Light Lager", abv: "4.2%", location: "St. Louis, MO", size: "16 oz", price: 6 },
  { name: "Stella Artois", style: "Lager", abv: "5.2%", location: "Leuven, Belgium", size: "16 oz", price: 7 },
  { name: "Coors Light", style: "Light Lager", abv: "4.2%", location: "Golden, CO", size: "16 oz", price: 6 },
  { name: "Miller Lite", style: "Light Lager", abv: "4.2%", location: "Milwaukee, WI", size: "16 oz", price: 6 },
  { name: "Yuengling", style: "Amber Lager", abv: "4.5%", location: "Pottsville, PA", size: "16 oz", price: 6 },
];

/**
 * Not printed on the menu. The taps rotate faster than the website does, so
 * the list above is presented as current rather than fixed.
 */
export const draftBeerNote =
  "Ask your server about rotating seasonal beers and what's new on tap.";

export const wine = {
  // The final menu groups the reds by grape — cabernets, then pinot noirs,
  // merlots, chiantis — rather than by whether a glass pour is offered.
  red: [
    { name: "Bar Dog Cabernet Sauvignon", region: "California, USA", glass: 8, bottle: 29 },
    { name: "Austin Hope Cabernet Sauvignon", region: "Paso Robles, CA", glass: 12, bottle: 42 },
    { name: "Jordan Cabernet Sauvignon", region: "Alexander Valley, CA", glass: null, bottle: 78 },
    { name: "Bar Dog Pinot Noir", region: "California, USA", glass: 8, bottle: 29 },
    { name: "Rascal Pinot Noir", region: "Oregon, USA", glass: 12, bottle: 36 },
    { name: "Ken Wright Pinot Noir", region: "Willamette Valley, OR", glass: 15, bottle: 55 },
    { name: "Flowers Pinot Noir", region: "Sonoma Coast, CA", glass: null, bottle: 78 },
    { name: "Cypress Merlot", region: "California, USA", glass: 10, bottle: 34 },
    { name: "Duckhorn Merlot", region: "Napa Valley, CA", glass: null, bottle: 72 },
    { name: "Frescobaldi Chianti", region: "Tuscany, Italy", glass: 12, bottle: 36 },
    { name: "Ruffino Chianti", region: "Tuscany, Italy", glass: null, bottle: 74 },
    { name: "Umani Ronchi Montepulciano", region: "Abruzzo, Italy", glass: 10, bottle: 34 },
    { name: "Caymus Cabernet 2023", region: "Napa Valley, CA", glass: null, bottle: 99 },
    { name: "Massolino Barolo", region: "Piedmont, Italy", glass: null, bottle: 72 },
    { name: "The Prisoner Red Blend", region: "California, USA", glass: null, bottle: 76 },
  ] as Wine[],
  whiteAndRose: [
    { name: "Bar Dog Pinot Grigio", region: "California, USA", glass: 8, bottle: 29 },
    { name: "Aqua di Venus Pinot Grigio", region: "Friuli, Italy", glass: 11, bottle: 34 },
    { name: "Bar Dog Sauvignon Blanc", region: "California, USA", glass: 8, bottle: 29 },
    { name: "Jacques Dumont Sancerre", region: "Loire Valley, France", glass: 17, bottle: 62 },
    { name: "Bar Dog Chardonnay", region: "California, USA", glass: 8, bottle: 29 },
    { name: "Austin Hope Chardonnay", region: "California, USA", glass: 12, bottle: 42 },
    { name: "Botella Chardonnay", region: "California, USA", glass: null, bottle: 65 },
    { name: "Aveleda Fonte Rosé", region: "Vinho Verde, Portugal", glass: 8, bottle: 29 },
    { name: "Bieler Père & Fils Rosé", region: "Provence, France", glass: 10, bottle: 36 },
  ] as Wine[],
  sparkling: [
    { name: "Santa Marina Prosecco", region: "Veneto, Italy", glass: 9, bottle: 34 },
    { name: "Pierre Chavin Zero Sparkling N.A.", region: "France", glass: 10, bottle: 34 },
  ] as Wine[],
};

export const wineGroups: { title: string; wines: Wine[] }[] = [
  { title: "Red", wines: wine.red },
  { title: "White & Rose", wines: wine.whiteAndRose },
  { title: "Sparkling", wines: wine.sparkling },
];

export const bottlesAndCans: Beer[] = [
  { name: "Twin Elephant Nosh Citra/Strata", style: "IPA", abv: "7.5%", location: "Chatham, NJ", size: "16 oz Can", price: 10 },
  { name: "Other Half Broccoli", style: "DDH Imperial IPA", abv: "7.9%", location: "Brooklyn, NY", size: "16 oz Can", price: 10 },
  { name: "Brix City Yam Jams", style: "Purple Ube IPA", abv: "8.0%", location: "Little Ferry, NJ", size: "16 oz Can", price: 10 },
  { name: "Czig Meister Pumpkin Foot", style: "Pumpkin Brown Ale", abv: "5.5%", location: "Hackettstown, NJ", size: "16 oz Can", price: 9 },
  { name: "Downeast Apple Pie", style: "Unfiltered Cider", abv: "5.0%", location: "Boston, MA", size: "12 oz Can", price: 8 },
  // The canned cocktails each carry their own base spirit and format on the
  // final menu rather than a shared "Cocktail".
  { name: "Surfside Iced Tea", style: "Vodka Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Surfside Lemonade", style: "Vodka Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Surfside Half & Half", style: "Vodka Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "High Noon Black Cherry", style: "Vodka Seltzer", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "High Noon Pineapple", style: "Vodka Seltzer", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Superlyte Fruit Punch", style: "Vodka Sports Drink", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Superlyte Blue Chill", style: "Vodka Sports Drink", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Corona Extra", style: "Light Lager", abv: "4.6%", size: "12 oz Bottle", price: 6 },
  { name: "Heineken", style: "Light Lager", abv: "5.0%", location: "Amsterdam, Netherlands", size: "12 oz Bottle", price: 6 },
  { name: "Bud Light", style: "Light Lager", abv: "4.2%", location: "St. Louis, MO", size: "12 oz Bottle", price: 5 },
  { name: "Budweiser", style: "Lager", abv: "5.0%", location: "St. Louis, MO", size: "12 oz Bottle", price: 5 },
  // The final menu prices these three the same in bottle as on draft.
  { name: "Coors Light", style: "Light Lager", abv: "4.2%", location: "Golden, CO", size: "12 oz Bottle", price: 6 },
  { name: "Michelob Ultra", style: "Light Lager", abv: "4.2%", location: "St. Louis, MO", size: "12 oz Bottle", price: 6 },
  { name: "Miller High Life", style: "Lager", abv: "4.6%", location: "Milwaukee, WI", size: "12 oz Bottle", price: 5 },
  { name: "Miller Lite", style: "Light Lager", abv: "4.2%", location: "Milwaukee, WI", size: "12 oz Bottle", price: 6 },
  { name: "Blue Moon", style: "White Ale", abv: "5.4%", location: "Golden, CO", size: "12 oz Bottle", price: 6 },
  // The final menu does print an ABV for the non-alcoholic beers.
  { name: "Guinness 0.0", style: "NA Stout", abv: "0.0%", location: "Dublin, Ireland", size: "14.9 oz Can", price: 7 },
  { name: "Sierra Nevada Trail Pass", style: "NA: Hazy IPA | Juicy IPA | Brewveza | Golden", abv: "0.5%", size: "12 oz Can", price: 5 },
  { name: "Heineken 0.0", style: "NA Lager", abv: "0.0%", location: "Amsterdam, Netherlands", size: "12 oz Bottle", price: 5 },
];

/** Section ids, shared by the page and its in-page navigation. */
export const barSections = [
  { id: "cocktails", title: "COCKTAILS" },
  { id: "draft-beer", title: "DRAFT BEER" },
  { id: "wine", title: "WINE" },
  { id: "bottles-cans", title: "BOTTLES + CANS" },
];
