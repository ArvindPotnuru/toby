import type { RewardsBenefitIcon } from "@/data/rewards";

/**
 * Line-art glyphs for the rewards pages, drawn inline rather than pulled from
 * an icon package — the site has no icon dependency and this does not add one.
 *
 * All of them share the geometry the site's other inline icons use: a 24×24
 * box, no fill, `currentColor` stroke at 1.4, round caps and joins. That is
 * what keeps them looking like one family beside the cocktail glasses, the
 * social marks and the crossed wheat, rather than like clip art.
 *
 * Every icon is decorative: the benefit it belongs to is always named in text
 * beside it, so each is `aria-hidden` and adds nothing to the reading order.
 */

const paths: Record<RewardsBenefitIcon | "join" | "earn" | "redeem", React.ReactNode> = {
  /* Gift box — the welcome bonus */
  gift: (
    <>
      <path d="M20 12v9H4v-9" />
      <path d="M2 8h20v4H2z" />
      <path d="M12 21V8" />
      <path d="M12 8S10.5 3 8 3a2.5 2.5 0 000 5h4z" />
      <path d="M12 8s1.5-5 4-5a2.5 2.5 0 010 5h-4z" />
    </>
  ),
  /* Loyalty card with a star — the visit reward */
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <path d="M12 12.4l1.1 2.1 2.4.35-1.75 1.65.42 2.3L12 17.73l-2.17 1.07.42-2.3L8.5 14.85l2.4-.35z" />
    </>
  ),
  /* Birthday cake with candles — the birthday treat */
  cake: (
    <>
      <path d="M3 21h18" />
      <path d="M4 21v-6a2 2 0 012-2h12a2 2 0 012 2v6" />
      <path d="M4 16c1.2 0 1.2 1 2.4 1s1.2-1 2.4-1 1.2 1 2.4 1 1.2-1 2.4-1 1.2 1 2.4 1 1.2-1 2.4-1" />
      <path d="M8 13V9.5" />
      <path d="M12 13V9.5" />
      <path d="M16 13V9.5" />
      <path d="M8 7.5c0-.8-.8-1-.8-1.8A.8.8 0 018 5c0 .8.8 1 .8 1.8a.8.8 0 01-.8.7z" />
      <path d="M12 7.5c0-.8-.8-1-.8-1.8A.8.8 0 0112 5c0 .8.8 1 .8 1.8a.8.8 0 01-.8.7z" />
      <path d="M16 7.5c0-.8-.8-1-.8-1.8A.8.8 0 0116 5c0 .8.8 1 .8 1.8a.8.8 0 01-.8.7z" />
    </>
  ),

  /* The three How It Works steps */
  join: (
    <>
      <path d="M12 11a4 4 0 100-8 4 4 0 000 8z" />
      <path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1" />
    </>
  ),
  earn: (
    <>
      <path d="M6 3v8a3 3 0 006 0V3" />
      <path d="M9 11v10" />
      <path d="M17 3c-1.5 2-2 4-2 6s.5 3 2 3 2-1 2-3-.5-4-2-6z" />
      <path d="M17 12v9" />
    </>
  ),
  redeem: (
    <>
      <path d="M20 12v9H4v-9" />
      <path d="M2 8h20v4H2z" />
      <path d="M12 21V8" />
      <path d="M12 8S10.5 3 8 3a2.5 2.5 0 000 5h4z" />
      <path d="M12 8s1.5-5 4-5a2.5 2.5 0 010 5h-4z" />
    </>
  ),
};

export default function RewardsIcon({
  name,
  size = 28,
  className = "",
}: {
  name: keyof typeof paths;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}
