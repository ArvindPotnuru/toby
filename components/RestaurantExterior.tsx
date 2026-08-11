import Image from "next/image";

type RestaurantExteriorProps = {
  variant?: "wide" | "location";
  className?: string;
  priority?: boolean;
};

const exteriorImage = {
  src: "/images/toby-grill-and-bar-front.jpg",
  width: 1024,
  height: 768,
  alt: "Front entrance of Toby Grill & Bar in Succasunna, NJ",
};

const variants = {
  wide: {
    ...exteriorImage,
    containerClass:
      "aspect-[16/9] max-h-[240px] sm:max-h-[320px] md:max-h-[420px] lg:max-h-none",
    imageClass: "object-cover object-[center_40%]",
  },
  location: {
    ...exteriorImage,
    containerClass: "aspect-[4/3] sm:aspect-[16/10]",
    imageClass: "object-cover object-[center_40%]",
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
