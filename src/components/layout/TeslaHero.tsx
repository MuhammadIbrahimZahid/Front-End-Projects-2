"use client";
import Image from "next/image";
import { useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";

const heroSlides = [
  {
    id: 1,
    title: "Model 3",
    subtitle: "Lease From $299/mo for a Limited Time",
    image: "/tesla-hero-1.jpg",
  },
  {
    id: 2,
    title: "Model Y",
    subtitle: "From $399/mo for a Limited Time",
    image: "/tesla-hero-2.jpg",
  },
];

export default function TeslaHero() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewportRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: true }),
  ]);

  const scrollTo = useCallback(
    (idx: number) => emblaApi?.scrollTo(idx),
    [emblaApi]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());

    emblaApi.on("select", onSelect);
    onSelect();

    // Ensure the cleanup function returns void
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "calc(100vh - 320px)" }}
    >
      <div ref={viewportRef} className="embla relative h-full w-full">
        <div className="embla__container flex h-full">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className="embla__slide relative flex-shrink-0 w-full h-full"
            >
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                fill
                priority={idx === 0}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
                <h1 className="mb-2 text-5xl md:text-6xl font-medium tracking-wide">
                  {slide.title}
                </h1>
                <p className="mb-8 text-lg font-normal">{slide.subtitle}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="rounded bg-blue-600 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                    Order Now
                  </button>
                  <button className="rounded bg-white/90 px-8 py-3 text-sm font-medium text-gray-900 transition-colors hover:bg-white">
                    View Inventory
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={scrollPrev}
        aria-label="Previous slide"
        className="absolute left-6 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={scrollNext}
        aria-label="Next slide"
        className="absolute right-6 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => scrollTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 w-2 rounded-full transition ${
              idx === selectedIndex
                ? "bg-white"
                : "bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
