"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/seo-config";
import Ornament from "@/components/Ornament";

const values = [
  {
    title: "A Chef-Led Kitchen",
    description:
      "Chef Mahendra Singh brings more than four decades of culinary experience, personal standards, and guest-first hospitality to every detail.",
    icon: "🌿",
  },
  {
    title: "Home-Style Cooking",
    description:
      "The food is built around comfort, care, and generous flavor — the kind of cooking guests return to again and again.",
    icon: "✦",
  },
  {
    title: "A Morris County Favorite",
    description:
      "After decades serving the area, Chef Mahendra is known by many local families, friends, and loyal customers.",
    icon: "🔥",
  },
  {
    title: "Warm Hospitality",
    description:
      "From the moment you walk in, our team is dedicated to making every visit relaxed, generous, and memorable.",
    icon: "🤝",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-6 text-center mb-20"
      >
        <Ornament className="mx-auto mb-6 h-7 w-auto text-gold" />
        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-gold mb-6">
          The Man Behind Toby Grill and Bar
        </h1>
        <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
          Chef Mahendra Singh is opening a new chapter in Succasunna: a
          neighborhood grill and sports bar shaped by 40+ years of experience,
          loyal Morris County guests, and a lifetime of hospitality.
        </p>
      </motion.div>

      {/* Chef Portrait */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto grid max-w-5xl gap-8 px-6 mb-20 md:grid-cols-[0.85fr_1.15fr] md:items-center"
      >
        <div className="overflow-hidden rounded-2xl border border-gold/30 bg-charcoal-light">
          <img
            src="/images/chef-mahendra-singh.png"
            alt="Chef Mahendra Singh, chef and owner of Toby Grill and Bar"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="rounded-2xl border border-cream/10 bg-charcoal-light p-8 md:p-10">
          <span className="inline-flex rounded-full border border-gold/60 px-4 py-1 text-xs font-medium text-gold-light tracking-[0.25em] uppercase mb-6">
            Opening Soon
          </span>
          <h2 className="font-serif text-3xl text-gold mb-5">
            The Chef Morris County Remembers
          </h2>
          <p className="text-cream/80 leading-relaxed">
            Public profiles describe Chef Mahendra as a lifelong cook who began
            in Jaipur, trained in a five-star hotel kitchen, and built his
            American career through Philadelphia, New York City, Pittsburgh, and
            New Jersey before founding Cinnamon in Morris Plains in 2005.
          </p>
          <p className="mt-4 text-cream/70 leading-relaxed">
            This portrait captures the chef Morris County guests remember while
            Toby Grill and Bar prepares for its next chapter.
          </p>
        </div>
      </motion.section>

      {/* Restaurant Story */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto max-w-4xl px-6 mb-20"
      >
        <div className="rounded-xl border border-cream/10 bg-charcoal-light p-8 md:p-12">
          <h2 className="font-serif text-2xl md:text-3xl text-gold mb-6">
            A Familiar Chef. A Fresh Beginning.
          </h2>
          <div className="space-y-5 text-cream/80 leading-relaxed">
            <p>
              My name is Mahendra Singh. For more than 40 years, I have had the
              privilege of building a life around food, service, and the people
              who make a restaurant feel like home. Many guests in Morris County
              know me from Cinnamon Restaurant in Morris Plains, where I spent
              20 years welcoming families, friends, and loyal customers.
            </p>
            <p>
              Before that, my journey took me through respected kitchens and
              hotel groups. Public coverage has traced that journey from Jaipur,
              where I began cooking and trained in a five-star hotel kitchen, to
              Indian restaurants in Philadelphia and New York City, six years
              running my own restaurant in Pittsburgh, then New York City,
              Edison, and finally Morris Plains. Those years taught me
              discipline, consistency, and the simple truth that guests remember
              how you make them feel.
            </p>
            <p>
              {siteConfig.name} is my next chapter. It will be a family-friendly
              neighborhood sports bar with home-style cooking, a warm dining
              room, and a menu made for regulars: soups, salads, appetizers,
              rice bowls, pasta, burgers, pizza, seafood, lamb rack, and comfort
              dishes that bring people together.
            </p>
            <p>
              To every customer, friend, and member of the community who has
              supported me over the last 20 years: thank you from the bottom of
              my heart. I am truly grateful for the opportunity to serve you,
              and I look forward to welcoming you again soon.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Chef Legacy */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto max-w-5xl px-6 mb-20"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-gold/30 bg-charcoal-light p-6 text-center">
            <p className="font-serif text-4xl text-gold mb-2">40+</p>
            <p className="text-cream/75">Years of experience</p>
          </div>
          <div className="rounded-xl border border-gold/30 bg-charcoal-light p-6 text-center">
            <p className="font-serif text-4xl text-gold mb-2">20</p>
            <p className="text-cream/75">Years serving Morris County at Cinnamon</p>
          </div>
          <div className="rounded-xl border border-gold/30 bg-charcoal-light p-6 text-center">
            <p className="font-serif text-4xl text-gold mb-2">2026</p>
            <p className="text-cream/75">A new chapter in Succasunna</p>
          </div>
        </div>
      </motion.section>

      {/* Public Note */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto max-w-4xl px-6 mb-20"
      >
        <div className="rounded-xl border border-cream/10 bg-charcoal p-8 md:p-10">
          <h2 className="font-serif text-2xl md:text-3xl text-gold mb-5">
            A Note to Our Guests
          </h2>
          <div className="space-y-4 text-cream/75 leading-relaxed">
            <p>
              Chef Mahendra Singh previously owned Cinnamon Restaurant at 2920
              Route 10 West, Morris Plains, New Jersey 07950. He operated that
              business for 20 years before selling it on December 31, 2024, and
              later remained with the company during a transition period.
            </p>
            <p>
              Chef Mahendra officially resigned on December 19, 2025 and is no
              longer associated with Cinnamon Restaurant in any capacity. Any
              current operations, products, services, or customer experiences at
              Cinnamon are the responsibility of its current owners and
              operators.
            </p>
            <p>
              If you knew Chef Mahendra from his years in Morris Plains, he
              looks forward to seeing you again at {siteConfig.name}.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Values */}
      <section className="bg-charcoal-light py-20">
        <div className="mx-auto max-w-5xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl md:text-4xl text-gold text-center mb-14"
          >
            What We Stand For
          </motion.h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-xl border border-cream/10 bg-charcoal p-6 md:p-8"
              >
                <h3 className="font-serif text-xl text-cream mb-3">
                  {value.title}
                </h3>
                <p className="text-cream/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="py-20"
      >
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="inline-flex rounded-full border border-gold/60 px-5 py-1.5 text-sm font-medium text-gold-light tracking-wider uppercase mb-6">
            Coming Summer 2026
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-gold mb-6">
            We&apos;re Getting Ready for You
          </h2>
          <p className="text-cream/80 text-lg leading-relaxed">
            Our team is hard at work preparing an extraordinary dining
            experience at {siteConfig.address.full}. From crafting the perfect
            ambiance to perfecting every recipe on our menu, every detail is
            being designed with you in mind. Stay tuned — something special is
            coming.
          </p>
        </div>
      </motion.section>
    </div>
  );
}
