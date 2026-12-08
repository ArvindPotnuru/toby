/**
 * Transcribed verbatim from "Toby Menu NEW 12_1_26.pdf" (pages 3 and 4) — the
 * bar's own menu is the source of truth.
 *
 * The printed page sets cocktail names and ingredients in small caps. The
 * ingredient lists are reproduced in the upper case the menu uses; the names
 * are stored in the title case they read as, and the styling is left to CSS.
 * Brands, spellings, and punctuation are exactly as printed — including
 * "Suckasunny Sangria" and "CURACAO" without a cedilla.
 *
 * Prices are printed as plain integers; the currency symbol is added when
 * rendering. Each cocktail now carries its own price — the card prices them
 * individually rather than setting one price over the section, as it used to.
 * Wine shows a glass price and a bottle price, and the menu prints an en dash
 * where a wine is bottle-only — `glass: null` models that.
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
  /** Priced per drink on the card, not once over the section. */
  price: number;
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

/*
 * In the card's own order, reading down the left column and then the right.
 * Murder Hornet, "Michter?... Hardly Know ‘Er" and The Garden Exchange are no
 * longer on the card and have come off.
 *
 * The glass drawn beside The Familiar's Due and Mules could not be read from
 * the new card, so both are set by how the drink is conventionally served —
 * rocks for the stirred, orange-peel gin drink, highball for a mule. Every
 * other glass carries over from the previous card. The icons are decorative,
 * so a wrong one misdraws nothing but the illustration.
 */
export const cocktails: Cocktail[] = [
  {
    name: "The Familiar's Due",
    glassType: "rocks",
    price: 15,
    ingredients: [
      "BARR HILL TOM CAT GIN | ST. GEORGE SPICED PEAR | HONEY",
      "ANGOSTURA | ORANGE BITTERS | ORANGE PEEL",
    ],
  },
  {
    name: "Suckasunny Sangria",
    glassType: "wine",
    price: 12,
    // Three versions under one heading and one price, as the card prints
    // them. The rosé repeats "ROSÉ" as its base; the red and the white take
    // theirs from the label.
    ingredients: [
      "ROSÉ: ROSÉ | ORANGE VODKA | PEACH SCHNAPPS | PINEAPPLE | BLACK CURRANT",
      "RED: PEACH SCHNAPPS | BRANDY | PINEAPPLE | SPRITE",
      "WHITE: TRIPLE SEC | BRANDY | PINEAPPLE | SPRITE",
    ],
  },
  {
    name: "Empress of the Lake",
    glassType: "coupe",
    price: 13,
    // "CURACAO" without a cedilla, as the card prints it.
    ingredients: [
      "EMPRESS GIN | PINEAPPLE SHRUB | ORANGE CURACAO | FRESH LEMON | PROSECCO",
    ],
  },
  {
    name: "Mules",
    glassType: "highball",
    price: 13,
    ingredients: [
      "MOSCOW | MEXICAN | MEDITERRANEAN | KENTUCKY",
      "SPIRIT TO STYLE | FRESH LIME | GINGER BEER",
    ],
  },
  {
    name: "The Roxbury Rose",
    glassType: "highball",
    price: 13,
    // The new card prints "CAMPO TEQUILA"; the previous one read "MI CAMPO".
    ingredients: ["CAMPO TEQUILA | ROSEMARY | FRESH LIME | GRAPEFRUIT SODA"],
  },
  {
    name: "Hazelnut Night Cap",
    glassType: "coupe",
    price: 13,
    ingredients: [
      "VANILLA VODKA | CRATER LAKE HAZELNUT ESPRESSO | ESPRESSO",
    ],
  },
  {
    name: "Craft Your Spritz",
    glassType: "wine",
    price: 13,
    ingredients: [
      "PROSECCO | CLUB SODA | YOUR CHOICE:",
      "ST. GEORGE SPICED PEAR | CAMPARI | APEROL | LIMONCELLO | ST. GERMAIN",
      "CHINOLA: MANGO | PASSION FRUIT | PINEAPPLE | GUAVA",
    ],
    note: "All Spritzes Can Be Made NA/Without Alcohol",
  },
];

/*
 * "Miller Lite" keeps the brewery's own spelling; the card prints "Miller
 * Light".
 *
 * The card gives Miller Lite 4.6% and Coors Light, Michelob Ultra and Stella
 * Artois 5.8%, all four of which disagree with what is here. The confirmed
 * price changes are applied; those four ABVs are left as they stand until the
 * owner confirms which figure is right, since an overstated ABV is the kind of
 * detail a guest may be choosing on.
 */
export const draftBeer: Beer[] = [
  { name: "Toby Amber Ale", style: "Amber Ale", abv: "5.2%", brewery: "Czig Meister Brewing", location: "Hackettstown, NJ", size: "16 oz", price: 7 },
  { name: "Maine Lunch", style: "American IPA", abv: "7.0%", location: "Freeport, ME", size: "16 oz", price: 9 },
  { name: "Allagash White", style: "White Ale", abv: "5.2%", location: "Portland, ME", size: "16 oz", price: 7 },
  { name: "Blue Moon", style: "White Ale", abv: "5.4%", location: "Golden, CO", size: "16 oz", price: 6 },
  { name: "Autodidact Daylily", style: "Hazy Pale Ale", abv: "5.8%", location: "Morris Plains, NJ", size: "16 oz", price: 8 },
  { name: "Equilibrium eMCee", style: "IPA", abv: "6.0%", location: "Middletown, NY", size: "16 oz", price: 9 },
  { name: "Kane Head High", style: "IPA", abv: "6.6%", location: "Ocean Township, NJ", size: "16 oz", price: 8 },
  { name: "Downeast Original", style: "Unfiltered Cider", abv: "5.1%", location: "Boston, MA", size: "16 oz", price: 7 },
  { name: "Guinness", style: "Dry Irish Stout", abv: "4.2%", location: "Dublin, Ireland", size: "20 oz", price: 8 },
  { name: "Carton This Town", style: "Lager", abv: "4.9%", location: "Atlantic Highlands, NJ", size: "16 oz", price: 8 },
  { name: "Michelob Ultra", style: "Light Lager", abv: "4.2%", location: "St. Louis, MO", size: "16 oz", price: 5 },
  { name: "Stella Artois", style: "Lager", abv: "5.2%", location: "Leuven, Belgium", size: "16 oz", price: 7 },
  { name: "Coors Light", style: "Light Lager", abv: "4.2%", location: "Golden, CO", size: "16 oz", price: 5 },
  { name: "Miller Lite", style: "Light Lager", abv: "4.2%", location: "Milwaukee, WI", size: "16 oz", price: 5 },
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
    { name: "Joel Gott Cabernet Sauvignon", region: "California, USA", glass: 12, bottle: 36 },
    { name: "Jordan Cabernet Sauvignon", region: "Alexander Valley, CA", glass: null, bottle: 78 },
    { name: "Bar Dog Pinot Noir", region: "California, USA", glass: 8, bottle: 29 },
    { name: "J. Lohr Pinot Noir", region: "Monterey, CA", glass: 12, bottle: 36 },
    { name: "Ken Wright Pinot Noir", region: "Willamette Valley, OR", glass: 15, bottle: 50 },
    { name: "Flowers Pinot Noir", region: "Sonoma Coast, CA", glass: null, bottle: 78 },
    { name: "Cypress Merlot", region: "California, USA", glass: 10, bottle: 32 },
    { name: "Duckhorn Merlot", region: "Napa Valley, CA", glass: null, bottle: 72 },
    { name: "Frescobaldi Chianti", region: "Tuscany, Italy", glass: 12, bottle: 36 },
    { name: "Ruffino Chianti", region: "Tuscany, Italy", glass: null, bottle: 74 },
    { name: "Umani Ronchi Montepulciano", region: "Abruzzo, Italy", glass: 10, bottle: 32 },
    { name: "Caymus Cabernet 2023", region: "Napa Valley, CA", glass: null, bottle: 99 },
    { name: "Massolino Barolo", region: "Piedmont, Italy", glass: null, bottle: 72 },
    { name: "The Prisoner Red Blend", region: "California, USA", glass: null, bottle: 76 },
  ] as Wine[],
  whiteAndRose: [
    { name: "Bar Dog Pinot Grigio", region: "California, USA", glass: 8, bottle: 29 },
    { name: "Ruffino Aqua di Venus Pinot Grigio", region: "Friuli, Italy", glass: 11, bottle: 34 },
    { name: "Bar Dog Sauvignon Blanc", region: "California, USA", glass: 8, bottle: 29 },
    { name: "Matua Sauvignon Blanc", region: "Marlborough, New Zealand", glass: 12, bottle: 36 },
    { name: "Jacques Dumont Sancerre", region: "Loire Valley, France", glass: 17, bottle: 62 },
    { name: "Bar Dog Chardonnay", region: "California, USA", glass: 8, bottle: 29 },
    { name: "Austin Hope Chardonnay", region: "California, USA", glass: 12, bottle: 36 },
    { name: "Botella Chardonnay", region: "California, USA", glass: null, bottle: 65 },
    { name: "Aveleda Fonte Rosé", region: "Vinho Verde, Portugal", glass: 8, bottle: 29 },
    { name: "Bieler Père & Fils Rosé", region: "Provence, France", glass: 10, bottle: 32 },
  ] as Wine[],
  sparkling: [
    { name: "Santa Marina Prosecco", region: "Veneto, Italy", glass: 9, bottle: 32 },
    { name: "Pierre Chavin Zero Sparkling N.A.", region: "France", glass: 10, bottle: 34 },
  ] as Wine[],
};

export const wineGroups: { title: string; wines: Wine[] }[] = [
  { title: "Red", wines: wine.red },
  { title: "White & Rose", wines: wine.whiteAndRose },
  { title: "Sparkling", wines: wine.sparkling },
];

/*
 * Blue Moon and Miller Lite are no longer packaged on the card; both are now
 * on draft above. Modelo is given no home town on the card, as Corona Extra
 * is not, so neither carries one here.
 */
export const bottlesAndCans: Beer[] = [
  // The canned cocktails each carry their own base spirit and format on the
  // card rather than a shared "Cocktail".
  { name: "Surfside Iced Tea", style: "Vodka Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Surfside Lemonade", style: "Vodka Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Surfside Half & Half", style: "Vodka Cocktail", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "High Noon Black Cherry", style: "Vodka Seltzer", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "High Noon Peach", style: "Vodka Seltzer", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "High Noon Pineapple", style: "Vodka Seltzer", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Superlyte Fruit Punch", style: "Vodka Sports Drink", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Superlyte Blue Chill", style: "Vodka Sports Drink", abv: "4.5%", size: "12 oz Can", price: 8 },
  { name: "Corona Extra", style: "Light Lager", abv: "4.6%", size: "12 oz Bottle", price: 6 },
  { name: "Modelo", style: "Lager", abv: "4.4%", size: "12 oz Bottle", price: 6 },
  { name: "Heineken", style: "Light Lager", abv: "5.0%", location: "Amsterdam, Netherlands", size: "12 oz Bottle", price: 6 },
  { name: "Bud Light", style: "Light Lager", abv: "4.2%", location: "St. Louis, MO", size: "12 oz Bottle", price: 5 },
  { name: "Budweiser", style: "Lager", abv: "5.0%", location: "St. Louis, MO", size: "12 oz Bottle", price: 5 },
  { name: "Coors Light", style: "Light Lager", abv: "4.2%", location: "Golden, CO", size: "12 oz Bottle", price: 6 },
  { name: "Michelob Ultra", style: "Light Lager", abv: "4.2%", location: "St. Louis, MO", size: "12 oz Bottle", price: 6 },
  { name: "Miller High Life", style: "Lager", abv: "4.6%", location: "Milwaukee, WI", size: "12 oz Bottle", price: 5 },
  // The card does print an ABV for the non-alcoholic beers.
  { name: "Guinness 0.0", style: "NA Stout", abv: "0.0%", location: "Dublin, Ireland", size: "14.9 oz Can", price: 7 },
  { name: "Heineken 0.0", style: "NA Lager", abv: "0.0%", location: "Amsterdam, Netherlands", size: "12 oz Bottle", price: 6 },
];

/** Section ids, shared by the page and its in-page navigation. */
export const barSections = [
  { id: "cocktails", title: "COCKTAILS" },
  { id: "draft-beer", title: "DRAFT BEER" },
  { id: "wine", title: "WINE" },
  { id: "bottles-cans", title: "BOTTLES + CANS" },
];
