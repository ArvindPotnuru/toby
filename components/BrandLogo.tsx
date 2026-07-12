import Image from "next/image";

const LOGO_WIDTH = 753;
const LOGO_HEIGHT = 450;

type BrandLogoProps = {
  size?: "header" | "hero" | "footer";
  className?: string;
  priority?: boolean;
};

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  header: "h-9 w-auto md:h-11",
  hero: "h-auto w-full max-w-sm sm:max-w-md md:max-w-lg",
  footer: "h-12 w-auto md:h-14",
};

export default function BrandLogo({
  size = "header",
  className = "",
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src="/images/toby-logo.png"
      alt="Toby Grill and Bar logo"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      className={`${sizeClasses[size]}${className ? ` ${className}` : ""}`}
    />
  );
}
