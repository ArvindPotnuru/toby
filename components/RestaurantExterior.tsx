import Image from "next/image";

type RestaurantExteriorProps = {
  variant?: "wide" | "location";
  className?: string;
  priority?: boolean;
};

const variants = {
  wide: {
    src: "/images/toby-restaurant-exterior-night.jpg",
    width: 1024,
    height: 768,
    alt: "Front entrance and sign of Toby Grill & Bar",
    containerClass:
      "aspect-[16/9] max-h-[240px] sm:max-h-[320px] md:max-h-[420px] lg:max-h-none",
    imageClass: "object-cover object-center",
  },
  location: {
    src: "/images/toby-restaurant-exterior-day.jpg",
    width: 576,
    height: 1024,
    alt: "Front entrance and sign of Toby Grill & Bar",
    containerClass: "aspect-[4/3] sm:aspect-[16/10]",
    imageClass: "object-cover object-[center_35%]",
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
      className={`overflow-hidden rounded-xl border border-cream/10 bg-charcoal-light shadow-lg shadow-black/20 ${config.containerClass}${className ? ` ${className}` : ""}`}
    >
      <Image
        src={config.src}
        alt={config.alt}
        width={config.width}
        height={config.height}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes={
          variant === "wide"
            ? "(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
            : "(max-width: 768px) 100vw, 480px"
        }
        className={`h-full w-full ${config.imageClass}`}
      />
    </div>
  );
}
