"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface City {
  id: string;
  name: string;
  country: string;
  eventCount: number;
  image: string;
}

interface TrendingCitiesCarouselProps {
  cities?: City[];
}

const defaultCities: City[] = [
  {
    id: "1",
    name: "New York",
    country: "USA",
    eventCount: 1234,
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop",
  },
  {
    id: "2",
    name: "London",
    country: "UK",
    eventCount: 987,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop",
  },
  {
    id: "3",
    name: "Tokyo",
    country: "Japan",
    eventCount: 856,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop",
  },
  {
    id: "4",
    name: "Paris",
    country: "France",
    eventCount: 743,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop",
  },
  {
    id: "5",
    name: "Berlin",
    country: "Germany",
    eventCount: 621,
    image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400&h=300&fit=crop",
  },
  {
    id: "6",
    name: "Sydney",
    country: "Australia",
    eventCount: 534,
    image: "https://images.unsplash.com/photo-1506973037679-a47053938c1e?w=400&h=300&fit=crop",
  },
];

export function TrendingCitiesCarousel({
  cities = defaultCities,
}: TrendingCitiesCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      scrollContainer.scrollLeft += e.deltaY;
    };

    scrollContainer.addEventListener("wheel", handleWheel, { passive: false });
    return () => scrollContainer.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="w-full py-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Trending Cities Near You</h2>
        <p className="text-muted-foreground">
          Discover popular event destinations
        </p>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {cities.map((city) => (
          <div
            key={city.id}
            className="flex-shrink-0 w-64 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
              <img
                src={city.image}
                alt={city.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-lg font-bold text-white">{city.name}</h3>
                <p className="text-sm text-white/80">{city.country}</p>
                <p className="text-xs text-white/60 mt-1">
                  {city.eventCount.toLocaleString()} events
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}