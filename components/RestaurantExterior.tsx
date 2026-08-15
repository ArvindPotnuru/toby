import Image from "next/image";

type RestaurantExteriorProps = {
  variant?: "wide" | "location";
  className?: string;
  priority?: boolean;
};

const exteriorImage = {
  src: "/images/toby-front-1.jpg",
  width: 1024,
  height: 768,
  alt: "The Toby Grill and Bar storefront on Route 10 East in Succasunna, New Jersey, with its lit sign and black awnings",
};

const variants = {
  wide: {
    containerClass: "aspect-[16/9] max-h-[280px] sm:max-h-[380px] md:max-h-[520px] lg:max-h-none",
    sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px",
  },
  location: {
    containerClass: "aspect-[4/3] sm:aspect-[16/10]",
    sizes: "(max-width: 768px) 100vw, 480px",
  },
} as const;

export default function RestaurantExterior({
  variant = "wide",
  className = "",
  priority = false,
}: RestaurantExteriorProps) {
  const config = variants[variant];

  return (
    <div
      className={`overflow-hidden border border-cream/10 bg-charcoal-light ${config.containerClass}${className ? ` ${className}` : ""}`}
    >
      <Image
        src={exteriorImage.src}
        alt={exteriorImage.alt}
        width={exteriorImage.width}
        height={exteriorImage.height}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes={config.sizes}
        className="h-full w-full object-cover object-[center_45%]"
      />
    </div>
  );
}
