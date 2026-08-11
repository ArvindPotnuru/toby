export type RestaurantPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const restaurantPhotos: RestaurantPhoto[] = [
  {
    src: "/images/toby-front-1.jpg",
    alt: "Front exterior of Toby Grill & Bar in Succasunna, NJ",
    width: 1024,
    height: 768,
  },
  {
    src: "/images/toby-front-2.jpg",
    alt: "Toby Grill & Bar exterior at night with illuminated signage",
    width: 1024,
    height: 768,
  },
];
