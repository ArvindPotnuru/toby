import Link from "next/link";
import { siteConfig } from "@/lib/seo-config";
import BrandLogo from "@/components/BrandLogo";
import { HoursCompact } from "@/components/Hours";
import OrderOnlineButton from "@/components/OrderOnlineButton";
import {
  CheckRewardsLink,
  JoinRewardsLink,
} from "@/components/RewardsButtons";
import { rewardsProgram } from "@/data/rewards";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YelpIcon,
} from "@/components/SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-charcoal-light border-t border-cream/15">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <div className="mb-5">
              <BrandLogo size="footer" />
            </div>
            <p className="text-cream/80 text-sm leading-relaxed">
              {siteConfig.address.full}
            </p>
            <HoursCompact className="text-cream/80 text-sm mt-2" />
            <p className="text-cream/80 text-sm mt-2">
              {siteConfig.phones.map((phone, idx) => (
                <span key={phone.tel}>
                  {idx > 0 && <span className="text-cream/40"> · </span>}
                  <a
                    href={`tel:${phone.tel}`}
                    className="hover:text-gold-light transition-colors"
                  >
                    {phone.display}
                  </a>
                </span>
              ))}
            </p>
            <p className="text-cream/80 text-sm mt-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-gold-light transition-colors"
              >
                {siteConfig.email}
              </a>
            </p>
            {siteConfig.onlineOrderingEnabled && (
              <div className="mt-5">
                <OrderOnlineButton variant="outline" className="text-xs" />
              </div>
            )}
          </div>

          <div className="md:text-right">
            <h3 className="heading-sm text-cream mb-4">Follow Us</h3>
            <div className="flex gap-4 md:justify-end">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                <InstagramIcon />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                <FacebookIcon />
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                <TikTokIcon />
              </a>
              <a
                href="#"
                aria-label="Yelp"
                className="text-cream/80 hover:text-gold-light transition-colors"
              >
                {/* TODO: Replace with real Yelp URL */}
                <YelpIcon />
              </a>
            </div>

            {/*
              Rewards sits above Careers: /rewards for the programme itself,
              then the two Toast links members actually came for.
            */}
            <nav aria-label="Rewards and careers" className="mt-6">
              <ul className="list-none space-y-2 text-sm md:text-right">
                <li>
                  <Link
                    href="/rewards"
                    className="text-cream/80 underline underline-offset-4 transition-colors hover:text-gold-light"
                  >
                    {rewardsProgram.name}
                  </Link>
                </li>
                <li>
                  <JoinRewardsLink
                    placement="footer"
                    label="Join Rewards"
                    className="text-cream/80"
                  />
                </li>
                <li>
                  <CheckRewardsLink
                    placement="footer"
                    className="text-cream/80"
                  />
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="text-cream/80 underline underline-offset-4 transition-colors hover:text-gold-light"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10">
          <p className="text-cream/50 text-sm text-center">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
