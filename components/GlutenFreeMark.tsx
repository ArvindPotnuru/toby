import Image from "next/image";

/**
 * The crossed-wheat symbol used on the printed menu, extracted from it so the
 * website marks gluten-free dishes with the same mark the kitchen uses.
 *
 * The alt text carries the meaning, so the information is not conveyed by the
 * image alone.
 */
export default function GlutenFreeMark({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Image
      src="/images/gluten-free.png"
      alt="Gluten free"
      width={512}
      height={512}
      className={`inline-block h-[1em] w-[1em] shrink-0 align-[-0.12em] opacity-70 ${className}`}
    />
  );
}
