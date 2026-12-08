"use client";

import { useState } from "react";
import { Coffee, Grid2X2, UtensilsCrossed } from "lucide-react";
import MenuCard from "@/app/components/menu-card";

const categories = ["All", "Coffee", "Food"] as const;
type Category = (typeof categories)[number];

const categoryIcons = {
  All: Grid2X2,
  Coffee,
  Food: UtensilsCrossed,
};

const menuItems = [
  { name: "Espresso", category: "Coffee", description: "A bold, rich shot with a smooth finish.", image: "/images/menu/coffee/espresso.png" },
  { name: "Iced Coffee", category: "Coffee", description: "Chilled, refreshing, and brewed for slow moments.", image: "/images/menu/coffee/iced.png" },
  { name: "Cafe Latte", category: "Coffee", description: "Velvety steamed milk poured over our signature espresso.", image: "/images/menu/coffee/latte.png" },
  { name: "Croissant", category: "Food", description: "Buttery, flaky layers baked fresh for every morning.", image: "/images/menu/food/crossaint.jpg" },
  { name: "Pasta", category: "Food", description: "Comforting pasta tossed in a flavourful house sauce.", image: "/images/menu/food/pasta.jpg" },
  { name: "Pizza", category: "Food", description: "A crisp base topped with generous, feel-good flavour.", image: "/images/menu/food/pizza.jpg" },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const visibleItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="relative w-full overflow-hidden bg-primary px-6 py-20 md:px-12 md:py-28 lg:px-24">
      <div className="pointer-events-none absolute -left-32 top-20 size-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.28em] text-background/65">Made at 96 East</p>
          <h2 className="mt-5 font-heading text-5xl leading-[0.95] tracking-tight text-background sm:text-6xl md:text-7xl">
            Food we make with love
          </h2>
          <p className="mx-auto mt-5 max-w-md font-body text-sm leading-6 text-background/75 sm:text-base">
            Wide range of things we offer
          </p>
        </div>

        <div className="relative mt-11 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            (() => {
              const Icon = categoryIcons[category];
              return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 font-body text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 sm:px-6 ${
                activeCategory === category
                  ? "border-background antialiased bg-primary text-background shadow-[0_8px_18px_rgba(99,7,29,0.2)]"
                  : "border-primary/25 bg-background/70 text-primary hover:border-primary hover:bg-primary hover:text-background"
              }`}
            >
              <Icon size={15} strokeWidth={1.8} />
              {category}
            </button>
              );
            })()
          ))}
        </div>

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visibleItems.map((item) => (
            <MenuCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
