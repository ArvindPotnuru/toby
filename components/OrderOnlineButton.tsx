import { siteConfig } from "@/lib/seo-config";

type OrderOnlineButtonProps = {
  variant?: "primary" | "outline" | "nav" | "link";
  className?: string;
};

const variantClasses: Record<
  NonNullable<OrderOnlineButtonProps["variant"]>,
  string
> = {
  primary:
    "rounded-md bg-gold px-6 py-3 font-medium text-charcoal transition-colors hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal",
  outline:
    "rounded-none border border-cream px-6 py-3 font-sans text-xs uppercase tracking-[0.2em] text-cream transition-colors hover:bg-cream hover:text-charcoal focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal",
  nav: "rounded-none bg-gold px-5 py-2 font-sans text-xs uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal",
  link: "font-sans text-sm text-cream/80 transition-colors hover:text-gold-light focus:outline-none focus:ring-2 focus:ring-gold rounded-sm",
};

export default function OrderOnlineButton({
  variant = "primary",
  className = "",
}: OrderOnlineButtonProps) {
  if (!siteConfig.onlineOrderingEnabled) return null;

  return (
    <a
      href={siteConfig.orderOnlineUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order Online through Toast"
      className={`inline-block text-center ${variantClasses[variant]}${className ? ` ${className}` : ""}`}
    >
      Order Online
    </a>
  );
}

export function OrderOnlinePrompt({ className = "" }: { className?: string }) {
  if (!siteConfig.onlineOrderingEnabled) return null;

  return (
    <div
      className={`rounded-xl border border-cream/10 bg-charcoal-light p-6 text-center${className ? ` ${className}` : ""}`}
    >
      <p className="text-cream/80 text-sm leading-relaxed mb-4">
        Prefer takeout? Order your favorites online through Toast.
      </p>
      <OrderOnlineButton variant="primary" />
    </div>
  );
}

export function OrderOnlineSticky() {
  if (!siteConfig.onlineOrderingEnabled) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-cream/10 bg-charcoal/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden"
      aria-hidden={false}
    >
      <OrderOnlineButton variant="primary" className="block w-full" />
    </div>
  );
}
