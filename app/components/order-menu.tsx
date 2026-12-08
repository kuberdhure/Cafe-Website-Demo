"use client";

import Image from "next/image";
import {
  Coffee,
  Grid2X2,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const items = [
  { id: "espresso", name: "Espresso", category: "Coffee", description: "Bold and beautifully balanced.", price: 160, image: "/images/menu/coffee/espresso.png" },
  { id: "iced-coffee", name: "Iced Coffee", category: "Coffee", description: "Cold, smooth and refreshing.", price: 240, image: "/images/menu/coffee/iced.png" },
  { id: "cafe-latte", name: "Cafe Latte", category: "Coffee", description: "Espresso with velvety steamed milk.", price: 260, image: "/images/menu/coffee/latte.png" },
  { id: "croissant", name: "Croissant", category: "Food", description: "Freshly baked buttery layers.", price: 190, image: "/images/menu/food/crossaint.jpg" },
  { id: "pasta", name: "Pasta", category: "Food", description: "Our comforting house favourite.", price: 360, image: "/images/menu/food/pasta.jpg" },
  { id: "pizza", name: "Pizza", category: "Food", description: "Crisp, generous and made to share.", price: 420, image: "/images/menu/food/pizza.jpg" },
] as const;

const categories = ["All", "Coffee", "Food"] as const;
type Category = (typeof categories)[number];
type Fulfilment = "Delivery" | "Takeaway";

const categoryIcons = { All: Grid2X2, Coffee, Food: UtensilsCrossed };
const CART_STORAGE_KEY = "96-east-cart";
const DEFAULT_QUANTITIES = { "cafe-latte": 1, croissant: 1 };
const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

export default function OrderMenu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [fulfilment, setFulfilment] = useState<Fulfilment>("Delivery");
  const [quantities, setQuantities] = useState<Record<string, number>>(DEFAULT_QUANTITIES);
  const [hasLoadedCart, setHasLoadedCart] = useState(false);

  useEffect(() => {
    const cartLoader = window.setTimeout(() => {
      try {
        const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart) as { quantities?: Record<string, number>; fulfilment?: Fulfilment };
          if (parsedCart.quantities && typeof parsedCart.quantities === "object") {
            setQuantities(parsedCart.quantities);
          }
          if (parsedCart.fulfilment === "Delivery" || parsedCart.fulfilment === "Takeaway") {
            setFulfilment(parsedCart.fulfilment);
          }
        }
      } catch {
        // Keep the sample cart if browser storage is unavailable or malformed.
      } finally {
        setHasLoadedCart(true);
      }
    }, 0);

    return () => window.clearTimeout(cartLoader);
  }, []);

  useEffect(() => {
    if (!hasLoadedCart) return;
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ quantities, fulfilment }));
    window.dispatchEvent(new Event("96-east-cart-updated"));
  }, [fulfilment, hasLoadedCart, quantities]);

  const visibleItems = activeCategory === "All" ? items : items.filter((item) => item.category === activeCategory);
  const cartItems = items.filter((item) => quantities[item.id]);
  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * quantities[item.id], 0),
    [cartItems, quantities],
  );
  const deliveryFee = fulfilment === "Delivery" && subtotal > 0 ? 50 : 0;
  const total = subtotal + deliveryFee;

  const changeQuantity = (id: string, change: number) => {
    setQuantities((current) => {
      const nextQuantity = Math.max(0, (current[id] ?? 0) + change);
      if (nextQuantity === 0) {
        const next = { ...current };
        delete next[id];
        return next;
      }
      return { ...current, [id]: nextQuantity };
    });
  };

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-clip bg-background px-3 py-8 text-primary min-[360px]:px-5 sm:px-8 lg:px-12 lg:py-12">
      <div className="mx-auto min-w-0 max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-primary/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.28em] text-primary/60">Order at 96 East</p>
            <h1 className="mt-3 font-heading text-4xl leading-none tracking-tight min-[360px]:text-5xl sm:text-6xl">A good meal is<br />a few taps away.</h1>
          </div>
          <div className="inline-flex w-full rounded-full border border-primary/20 bg-[#e4e4b7] p-1 sm:w-auto">
            {(["Delivery", "Takeaway"] as const).map((option) => {
              const Icon = option === "Delivery" ? Truck : Store;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFulfilment(option)}
                  className={`flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-2 py-3 font-body text-[10px] font-semibold uppercase tracking-[0.08em] transition-all min-[360px]:gap-2 min-[360px]:px-4 min-[360px]:text-xs min-[360px]:tracking-[0.12em] sm:px-5 ${
                    fulfilment === option ? "bg-primary text-background shadow-md" : "text-primary/70"
                  }`}
                >
                  <Icon size={15} strokeWidth={1.8} className="shrink-0" />
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[190px_minmax(0,1fr)_340px]">
          <aside className="min-w-0 lg:sticky lg:top-6 lg:h-fit">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary/55">Browse menu</p>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
              {categories.map((category) => {
                const Icon = categoryIcons[category];
                const count = category === "All" ? items.length : items.filter((item) => item.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`flex shrink-0 items-center justify-between gap-4 rounded-full px-4 py-3 text-left font-body text-sm transition-all lg:rounded-xl ${
                      activeCategory === category ? "bg-primary text-background shadow-md" : "bg-[#e4e4b7] text-primary hover:bg-primary/10"
                    }`}
                  >
                    <span className="flex items-center gap-2"><Icon size={16} strokeWidth={1.8} />{category}</span>
                    <span className="text-xs opacity-65">{count}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <section aria-label="Menu items" className="min-w-0">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-3xl">{activeCategory === "All" ? "The full menu" : activeCategory}</h2>
              <p className="font-body text-xs uppercase tracking-[0.14em] text-primary/55">{visibleItems.length} items</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {visibleItems.map((item) => {
                const quantity = quantities[item.id] ?? 0;
                return (
                  <article key={item.id} className="group flex h-full w-full min-w-0 max-w-full flex-col overflow-hidden rounded-xl bg-[#e4e4b7] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(99,7,29,0.14)] sm:rounded-2xl">
                    {/* No min-height: with an aspect ratio it can force extra width */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image src={item.image} alt={item.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                      <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                        <div className="min-w-0">
                          <h3 className="break-words font-heading text-xl leading-none sm:text-2xl">{item.name}</h3>
                          <p className="mt-2 min-h-10 break-words font-body text-sm leading-5 text-primary/70">{item.description}</p>
                        </div>
                        <span className="my-2 shrink-0 self-end font-body text-lg font-semibold sm:self-auto sm:text-sm">{formatPrice(item.price)}</span>
                      </div>
                      {quantity === 0 ? (
                        <button type="button" onClick={() => changeQuantity(item.id, 1)} className="mt-auto flex w-full min-w-0 items-center justify-center gap-1.5 bg-primary px-3 py-3 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-background transition-colors hover:bg-secondary sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.14em]">
                          <Plus size={14} strokeWidth={2} className="shrink-0 sm:size-[15px]" /> Add to order
                        </button>
                      ) : (
                        <div className="mt-auto flex items-center justify-between border border-primary/25 px-2 py-2">
                          <button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`} className="flex size-8 items-center justify-center transition-colors hover:bg-primary hover:text-background"><Minus size={16} /></button>
                          <span className="font-body text-sm font-semibold">{quantity}</span>
                          <button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`} className="flex size-8 items-center justify-center bg-primary text-background transition-colors hover:bg-secondary"><Plus size={16} /></button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <aside className="min-w-0 lg:sticky lg:top-6 lg:h-fit">
            <div id="cart" className="rounded-2xl bg-primary p-4 text-background shadow-[0_16px_35px_rgba(99,7,29,0.2)] min-[360px]:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-heading text-3xl"><ShoppingBag size={23} /> Your order</h2>
                <span className="rounded-full bg-background/15 px-3 py-1 font-body text-xs">{cartItems.reduce((count, item) => count + quantities[item.id], 0)} items</span>
              </div>
              {cartItems.length === 0 ? (
                <p className="py-12 text-center font-body text-sm leading-6 text-background/65">Your cart is waiting for something delicious.</p>
              ) : (
                <div className="mt-6 divide-y divide-background/15">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-4 first:pt-0">
                      <div className="flex justify-between gap-4">
                        <div className="min-w-0">
                          <p className="font-heading text-xl">{item.name}</p>
                          <p className="mt-1 font-body text-xs text-background/65">{formatPrice(item.price)} each</p>
                        </div>
                        <p className="shrink-0 font-body text-sm font-semibold">{formatPrice(item.price * quantities[item.id])}</p>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`} className="flex size-7 items-center justify-center border border-background/30"><Minus size={14} /></button>
                          <span className="font-body text-sm">{quantities[item.id]}</span>
                          <button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`} className="flex size-7 items-center justify-center border border-background/30"><Plus size={14} /></button>
                        </div>
                        <button type="button" onClick={() => changeQuantity(item.id, -quantities[item.id])} aria-label={`Remove ${item.name} from cart`} className="text-background/65 transition-colors hover:text-background"><Trash2 size={15} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-5 border-t border-background/20 pt-5 font-body text-sm">
                <div className="flex justify-between text-background/70"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="mt-3 flex justify-between text-background/70"><span>{fulfilment} fee</span><span>{deliveryFee ? formatPrice(deliveryFee) : "Free"}</span></div>
                <div className="mt-5 flex flex-wrap justify-between gap-2 font-heading text-3xl"><span>Total</span><span>{formatPrice(total)}</span></div>
              </div>
              <button type="button" disabled={!cartItems.length} className="mt-6 w-full bg-background px-4 py-4 font-body text-xs font-semibold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45">
                Continue to checkout
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
