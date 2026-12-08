import Image from "next/image";
import { ShoppingBag } from "lucide-react";

type MenuCardProps = {
  name: string;
  description: string;
  image: string;
};

export default function MenuCard({ name, description, image }: MenuCardProps) {
  return (
    <article className="group relative flex min-h-[31rem] flex-col overflow-hidden rounded-[1.75rem] bg-background
     shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(99,7,29,0.18)]">
      <div className="relative h-[21rem] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
        {/* <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-background/90 text-primary backdrop-blur-sm transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight size={18} strokeWidth={1.7} />
        </span> */}
      </div>
      <div className="flex flex-1 flex-col px-6 py-6">
        <h3 className="font-heading text-3xl leading-none tracking-tight text-primary">{name}</h3>
        <p className="mt-3 max-w-xs font-body text-sm leading-6 text-primary/75">{description}</p>
        <a
          href="/order"
          className="mt-auto inline-flex w-fit self-end items-center gap-2 bg-primary px-4 py-3 font-body text-xs font-semibold uppercase tracking-[0.14em] text-background transition-all duration-300 hover:-translate-y-0.5  hover:shadow-[3px_3px_0_var(--secondary)]"
        >
          <ShoppingBag size={14} strokeWidth={1.8} />
          Order Now
        </a>
      </div>
    </article>
  );
}
