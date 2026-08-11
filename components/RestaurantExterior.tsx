"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { restaurantPhotos } from "@/data/restaurant-photos";

type RestaurantExteriorProps = {
  variant?: "wide" | "location";
  className?: string;
  priority?: boolean;
};

const AUTO_ADVANCE_MS = 5500;
const SWIPE_THRESHOLD = 48;

const variantStyles = {
  wide: {
    containerClass:
      "aspect-[16/9] max-h-[240px] sm:max-h-[320px] md:max-h-[420px] lg:max-h-none",
    imageClass: "object-cover object-[center_40%]",
    sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px",
  },
  location: {
    containerClass: "aspect-[4/3] sm:aspect-[16/10]",
    imageClass: "object-cover object-[center_40%]",
    sizes: "(max-width: 768px) 100vw, 480px",
  },
} as const;

export default function RestaurantExterior({
  variant = "wide",
  className = "",
  priority = false,
}: RestaurantExteriorProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const config = variantStyles[variant];
  const photoCount = restaurantPhotos.length;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setCurrentIndex((index + photoCount) % photoCount);
    },
    [photoCount]
  );

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photoCount);
  }, [photoCount]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photoCount) % photoCount);
  }, [photoCount]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || photoCount <= 1) return;

    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused, prefersReducedMotion, photoCount]);

  const pause = () => setIsPaused(true);
  const resume = () => setIsPaused(false);

  const handleTouchStart = (event: React.TouchEvent) => {
    pause();
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;

    if (startX == null || endX == null) {
      resume();
      return;
    }

    const delta = startX - endX;
    if (Math.abs(delta) >= SWIPE_THRESHOLD) {
      if (delta > 0) goNext();
      else goPrev();
    }

    window.setTimeout(resume, AUTO_ADVANCE_MS);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      pause();
      goNext();
      window.setTimeout(resume, AUTO_ADVANCE_MS);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      pause();
      goPrev();
      window.setTimeout(resume, AUTO_ADVANCE_MS);
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-cream/10 bg-charcoal-light shadow-lg shadow-black/20 ${config.containerClass}${className ? ` ${className}` : ""}`}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          resume();
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Restaurant exterior photos"
    >
      <div
        className={`flex h-full w-full ${prefersReducedMotion ? "" : "transition-transform duration-500 ease-out"}`}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {restaurantPhotos.map((photo, index) => (
          <div key={photo.src} className="relative h-full min-w-full shrink-0">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              priority={priority && index === 0}
              loading={priority && index === 0 ? undefined : "lazy"}
              sizes={config.sizes}
              className={`h-full w-full ${config.imageClass}`}
            />
          </div>
        ))}
      </div>

      {photoCount > 1 && (
        <>
          <button
            type="button"
            onClick={() => {
              pause();
              goPrev();
              window.setTimeout(resume, AUTO_ADVANCE_MS);
            }}
            aria-label="Previous restaurant photo"
            className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-cream/20 bg-charcoal/70 p-2 text-cream/80 opacity-0 transition-opacity hover:text-cream focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-gold md:block md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => {
              pause();
              goNext();
              window.setTimeout(resume, AUTO_ADVANCE_MS);
            }}
            aria-label="Next restaurant photo"
            className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-cream/20 bg-charcoal/70 p-2 text-cream/80 opacity-0 transition-opacity hover:text-cream focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-gold md:block md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-charcoal/80 to-transparent" />

          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2 px-4">
            {restaurantPhotos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                aria-label={`Show photo ${index + 1}: ${photo.alt}`}
                aria-current={index === currentIndex ? "true" : undefined}
                onClick={() => {
                  pause();
                  goTo(index);
                  window.setTimeout(resume, AUTO_ADVANCE_MS);
                }}
                className={`pointer-events-auto h-2.5 w-2.5 rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal/80 ${
                  index === currentIndex
                    ? "border-cream bg-cream"
                    : "border-cream/60 bg-transparent hover:border-cream/90"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
