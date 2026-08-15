import Image from "next/image";

const LOGO_WIDTH = 753;
const LOGO_HEIGHT = 450;

type BrandLogoProps = {
  size?: "header" | "hero" | "footer";
  /**
   * "ink" is the black wordmark for light surfaces. "light" inverts the same
   * artwork to white for use over the dark hero photograph — the logo is black
   * line art on transparency, so inverting yields a clean white mark without a
   * second asset to keep in sync.
   */
  tone?: "ink" | "light";
  className?: string;
  priority?: boolean;
};

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  header: "h-9 w-auto md:h-11",
  hero: "h-auto w-full max-w-sm sm:max-w-md md:max-w-lg",
  footer: "h-12 w-auto md:h-14",
};

const toneClasses: Record<NonNullable<BrandLogoProps["tone"]>, string> = {
  ink: "",
  light: "[filter:invert(1)_drop-shadow(0_1px_3px_rgba(10,8,6,0.55))]",
};

export default function BrandLogo({
  size = "header",
  tone = "ink",
  className = "",
  priority = false,
}: BrandLogoProps) {
  const classes = [sizeClasses[size], toneClasses[tone], className]
    .filter(Boolean)
    .join(" ");

  return (
    <Image
      src="/images/toby-logo.png"
      alt="Toby Grill and Bar logo"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      className={classes}
    />
  );
}
