import Image from "next/image";
import { ShoppingBag } from "lucide-react";

type MenuCardProps = {
  name: string;
  description: string;
  image: string;
};

export default function MenuCard({ name, description, image }: MenuCardProps) {
  return (
    <article className="group relative flex w-full min-w-0 max-w-full flex-col overflow-hidden rounded-2xl bg-background shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(99,7,29,0.18)] max-[320px]:rounded-xl sm:min-h-[31rem] sm:rounded-[1.75rem]">
      <div className="relative h-64 w-full overflow-hidden max-[320px]:h-44 sm:h-[21rem]">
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
      <div className="flex min-w-0 flex-1 flex-col p-5 max-[320px]:p-3 sm:px-6 sm:py-6">
        <h3 className="break-words font-heading text-2xl leading-none tracking-tight text-primary max-[320px]:text-xl sm:text-3xl">{name}</h3>
        <p className="mt-3 max-w-xs break-words font-body text-sm leading-6 text-primary/75 max-[320px]:mt-2 max-[320px]:text-[13px] max-[320px]:leading-5">{description}</p>
        <a
          href="/order"
          className="mt-6 inline-flex w-fit max-w-full self-end items-center gap-1.5 bg-primary px-3 py-2.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--secondary)] max-[320px]:mt-4 max-[320px]:px-2.5 max-[320px]:py-2 max-[320px]:text-[9px] sm:mt-auto sm:gap-2 sm:px-4 sm:py-3 sm:text-xs sm:tracking-[0.14em]"
        >
          <ShoppingBag size={14} strokeWidth={1.8} />
          Order Now
        </a>
      </div>
    </article>
  );
}
