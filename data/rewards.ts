/**
 * Toby Rewards — the restaurant's loyalty programme.
 *
 * A VISIT-based programme, not a points or spend programme: guests collect
 * visits, and every `visitsPerReward` visits earns `rewardAmount` off. Nothing
 * here should describe points, dollars spent, or tiers.
 *
 * Three confirmed benefits: the signup bonus, the visit reward, and the
 * birthday treat. The numbers below drive every figure printed on the site, so
 * changing the reward, the visit threshold, the signup bonus or the birthday
 * amount updates the home page, the rewards page, the announcement, the FAQ
 * and the example card together. The prose is written around them rather than
 * hardcoding "5" and "$10" in the copy.
 *
 * The birthday treat runs for the member's whole birth MONTH, not the day
 * itself — `birthdayWindow` carries that wording so no copy narrows it to the
 * date. The signup bonus is one-time.
 *
 * Nothing claims the birthday treat and a visit reward can be used on the same
 * cheque: they are separate benefits and the site never says otherwise.
 *
 * Only confirmed benefits appear here — no referral bonuses, tiers, cashback,
 * free appetisers, minimum spends, expiry dates or eligibility rules. None of
 * those have been confirmed, and inventing them on a live restaurant site
 * would be a promise the kitchen never made. Toast holds the birthday dates;
 * this site never collects them.
 */

export const rewardsProgram = {
  name: "Toby Rewards",
  /** Dollars off, earned each time the visit threshold is reached. */
  rewardAmount: 10,
  /** Visits needed per reward. */
  visitsPerReward: 5,
  /** Visits credited just for joining. One-time. */
  signupBonusVisits: 1,
  /** Dollars off during the member's birth month. */
  birthdayRewardAmount: 5,
  /** The window the birthday treat is good for, as the site words it. */
  birthdayWindow: "birthday month",
};

const {
  rewardAmount,
  visitsPerReward,
  signupBonusVisits,
  birthdayRewardAmount,
  birthdayWindow,
} = rewardsProgram;

/** "$10" — the reward, formatted the way the rest of the site prices things. */
export const rewardLabel = `$${rewardAmount}`;

/** "$5" — the birthday treat. */
export const birthdayLabel = `$${birthdayRewardAmount}`;

/** Visits still to go once the signup bonus has landed. */
export const visitsAfterSignup = visitsPerReward - signupBonusVisits;

/**
 * The programme in one line, used wherever a short summary is needed.
 */
export const rewardsSummary = `Earn ${rewardLabel} off every ${visitsPerReward} visits`;

export const rewardsCta = {
  join: `Join ${rewardsProgram.name}`,
  check: "Check My Rewards",
};

/**
 * The compact promotional line near the top of the home page.
 *
 * All three benefits do not fit a phone without wrapping to four lines, so
 * `shortText` carries the headline pair on narrow screens and the full line
 * takes over from `sm` up. Both say the same thing; neither adds a benefit the
 * other leaves out.
 */
export const rewardsAnnouncement = {
  text: `Join ${rewardsProgram.name}! Get ${signupBonusVisits} bonus visit, earn ${rewardLabel} off every ${visitsPerReward} visits, and enjoy ${birthdayLabel} off during your ${birthdayWindow}.`,
  shortText: `Earn ${rewardLabel} off every ${visitsPerReward} visits + a ${birthdayLabel} birthday treat!`,
  cta: "Join Now",
};

/**
 * The three confirmed benefits, in the order they happen to a member: joining,
 * returning, then their birthday. `icon` names a glyph in
 * `components/RewardsIcons.tsx`. Shared by the home page rows and the rewards
 * page cards so the two can never drift apart.
 */
export type RewardsBenefitIcon = "gift" | "card" | "cake";

export const rewardsBenefitList: {
  id: string;
  icon: RewardsBenefitIcon;
  /** The figure, set large. */
  highlight: string;
  /** The short form, for the home page. */
  shortTitle: string;
  shortDescription: string;
  /** The long form, for the rewards page cards. */
  title: string;
  description: string;
}[] = [
  {
    id: "welcome",
    icon: "gift",
    highlight: `${signupBonusVisits} Bonus Visit`,
    shortTitle: `${signupBonusVisits} Bonus Visit`,
    shortDescription: "Just for signing up!",
    title: "A Little Welcome Gift",
    description: `Join ${rewardsProgram.name} and receive ${signupBonusVisits} bonus visit just for signing up. That means you're only ${visitsPerReward - signupBonusVisits} visits away from your first ${rewardLabel} reward.`,
  },
  {
    id: "visits",
    icon: "card",
    highlight: `${rewardLabel} Off`,
    shortTitle: `${rewardLabel} Off`,
    shortDescription: `Every ${visitsPerReward} visits.`,
    title: "Every Visit Counts",
    description: `Enjoy your favorite meals, discover something new, and earn ${rewardLabel} off every ${visitsPerReward} visits. The more you visit, the more you earn.`,
  },
  {
    id: "birthday",
    icon: "cake",
    highlight: `${birthdayLabel} Off`,
    shortTitle: `${birthdayLabel} Birthday Treat`,
    shortDescription: `Enjoy ${birthdayLabel} off during your ${birthdayWindow}.`,
    title: "Celebrate Your Birthday With Us",
    description: `Birthdays deserve something special. Enjoy ${birthdayLabel} off during your ${birthdayWindow} as a little birthday gift from the Toby family.`,
  },
];

/** The home page section. */
export const rewardsHome = {
  label: "Toby Rewards",
  heading: "Join the Toby Family",
  tagline: "More Visits. More Rewards. More Reasons to Celebrate.",
  description:
    "Good food is even better when it comes with rewards. Join Toby Rewards and enjoy a little something extra for signing up, coming back, and celebrating your birthday with us.",
  memberNote: "Already a member? Check your rewards anytime.",
  learnMore: "Learn More",
};

/** The rewards page hero. */
export const rewardsHero = {
  label: "Toby Rewards",
  heading: ["Good Food. Great Company.", "Even Better Rewards."],
  description:
    "At Toby Grill and Bar, being part of the family comes with perks. From your very first visit to your birthday celebration, we're giving you even more reasons to come back.",
  promo: rewardsSummary,
  incentive: `Plus, get ${signupBonusVisits} bonus visit when you join and enjoy a ${birthdayLabel} birthday treat during your ${birthdayWindow}.`,
};

export const rewardsSteps = {
  heading: "Getting Rewarded Is Easy",
  support: "Three simple steps to make every visit count.",
  steps: [
    {
      id: "join",
      title: "Join the Family",
      description: `Sign up for ${rewardsProgram.name} and receive ${signupBonusVisits} bonus visit to get you started.`,
    },
    {
      id: "earn",
      title: "Dine & Earn",
      description:
        "Enjoy your favorite meals at Toby Grill and Bar. Every visit brings you closer to your next reward.",
    },
    {
      id: "redeem",
      title: "Enjoy Your Rewards",
      description: `Earn ${rewardLabel} off every ${visitsPerReward} visits, plus enjoy a special ${birthdayLabel} treat during your ${birthdayWindow}.`,
    },
  ],
};

/**
 * The example punch card. `exampleLabel` is not decoration: the card shows one
 * visit already stamped to illustrate the signup bonus, and without the label
 * it could be mistaken for a real member's live balance.
 */
export const rewardsCard = {
  heading: "You're Already One Visit Ahead!",
  description: `Sign up today and get ${signupBonusVisits} bonus visit. Just ${visitsAfterSignup} more visits to earn your first ${rewardLabel} reward.`,
  cta: "Start Earning Rewards",
  exampleLabel: "Example rewards card",
  /**
   * The card counts visits only. Said plainly beside it so the birthday treat
   * is not mistaken for part of that progress — they are separate benefits.
   */
  birthdayAside: `Your ${birthdayLabel} birthday treat is separate from this visit count, and arrives during your ${birthdayWindow}.`,
};

export const rewardsBenefits = {
  heading: "Being Part of the Toby Family Has Its Perks",
  description:
    "A little thank you for joining us, coming back, and celebrating life's special moments with us.",
};

/**
 * The FAQ. `link` marks the answers that carry an inline link — "toast-signup"
 * and "toast-lookup" render the external Toast links, "contact" the internal
 * contact page. The page renders the link rather than the data holding markup.
 */
export type RewardsFaq = {
  question: string;
  answer: string;
  link?: "toast-signup" | "toast-lookup" | "contact";
};

export const rewardsFaq = {
  heading: "Got Questions?",
  items: [
    {
      question: `What is ${rewardsProgram.name}?`,
      answer: `${rewardsProgram.name} is our loyalty program designed to thank our guests for coming back. Earn ${rewardLabel} off for every ${visitsPerReward} visits to Toby Grill and Bar.`,
    },
    {
      question: `What benefits do I get with ${rewardsProgram.name}?`,
      answer: `As a ${rewardsProgram.name} member, you'll receive ${signupBonusVisits} bonus visit when you sign up, earn ${rewardLabel} off every ${visitsPerReward} visits, and enjoy ${birthdayLabel} off during your ${birthdayWindow}.`,
    },
    {
      question: `How do I join ${rewardsProgram.name}?`,
      answer: `Simply click the ${rewardsCta.join} button and complete the quick signup process through Toast.`,
      link: "toast-signup",
    },
    {
      question: "Do I receive a signup bonus?",
      answer: `Yes! New members receive a one-time bonus of ${signupBonusVisits} visit just for signing up. That puts you only ${visitsAfterSignup} visits away from your first ${rewardLabel} reward.`,
    },
    {
      question: "How do I earn rewards?",
      answer: `Collect visits at Toby Grill and Bar. Every ${visitsPerReward} visits earns you a ${rewardLabel} reward.`,
    },
    {
      question: "Do you offer birthday rewards?",
      answer: `Absolutely! ${rewardsProgram.name} members receive ${birthdayLabel} off during their ${birthdayWindow}. It's our little way of making your celebration even more special.`,
    },
    {
      question: "Do I have to visit on my actual birthday?",
      answer: `No. You can enjoy your ${birthdayLabel} birthday reward during your ${birthdayWindow}.`,
    },
    {
      question: "How can I check my rewards?",
      answer: `Click ${rewardsCta.check} to view your current progress and available rewards through Toast.`,
      link: "toast-lookup",
    },
    {
      question: "Who can help me with my rewards?",
      answer:
        "Our team at Toby Grill and Bar will be happy to help you with any questions during your visit. You can also reach out to us through our Contact page.",
      link: "contact",
    },
  ] as RewardsFaq[],
};

export const rewardsClosing = {
  heading: "There's Always a Reason to Celebrate at Toby's.",
  description: [
    "Your welcome bonus, your next reward, and your birthday treat are waiting. Join the Toby family and make every visit a little more rewarding.",
  ],
};
