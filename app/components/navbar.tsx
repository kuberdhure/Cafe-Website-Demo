import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Menu", href: "/#menu" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  return (
    <header className="w-full bg-background text-primary">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 w-full items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link href="/#home" className="shrink-0">
          <Image
            src="/images/96_logo-rectangle.png"
            alt="Cafe 96"
            width={897}
            height={314}
            className="h-[3.5rem] w-auto object-contain"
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

        <a
          href="/order"
          className="bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-background transition-opacity hover:opacity-85"
        >
          Order Now
        </a>
      </nav>
    </header>
  );
}
