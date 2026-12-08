"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Menu", href: "/#menu" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const isOrderPage = pathname === "/order";

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const savedCart = window.localStorage.getItem("96-east-cart");
        const parsedCart = savedCart ? (JSON.parse(savedCart) as { quantities?: Record<string, number> }) : null;
        setCartCount(Object.values(parsedCart?.quantities ?? {}).reduce((total, quantity) => total + quantity, 0));
      } catch {
        setCartCount(0);
      }
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("96-east-cart-updated", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("96-east-cart-updated", updateCartCount);
    };
  }, []);

  return (
    <header className="w-full bg-background text-primary">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 w-full items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link href="/" className="shrink-0">
          <Image
            src="/images/96_logo-rectangle.png"
            alt="Cafe 96"
            width={897}
            height={314}
            className="h-[2.5rem] w-auto object-contain"
            priority
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium uppercase tracking-[0.16em] transition-opacity hover:opacity-65"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {isOrderPage ? (
          <a
            href="#cart"
            aria-label={`View cart, ${cartCount} items`}
            className="relative flex size-11 items-center justify-center bg-primary text-background transition-opacity hover:opacity-85"
          >
            <ShoppingBag size={20} strokeWidth={1.8} />
            <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-secondary font-body text-[10px] font-semibold text-background">
              {cartCount}
            </span>
          </a>
        ) : (
          <Link
            href="/order"
            className="bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-85"
          >
            Order Now
          </Link>
        )}
      </nav>
    </header>
  );
}
