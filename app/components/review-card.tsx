import { Quote, Star } from "lucide-react";

type ReviewCardProps = {
  quote: string;
  name: string;
  detail: string;
};

export default function ReviewCard({ quote, name, detail }: ReviewCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-primary/15 bg-[#e4e4b7] p-7 transition-transform duration-300 hover:-translate-y-1">
      <Quote className="text-primary/45" size={28} strokeWidth={1.5} />
      <div className="mt-5 flex gap-1 text-primary" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={14} fill="currentColor" strokeWidth={1.5} />
        ))}
      </div>
      <blockquote className="mt-5 font-heading text-2xl leading-snug text-primary">“{quote}”</blockquote>
      <div className="mt-auto pt-7">
        <p className="font-body text-sm font-semibold text-primary">{name}</p>
        <p className="mt-1 font-body text-xs uppercase tracking-[0.14em] text-primary/60">{detail}</p>
      </div>
    </article>
  );
}
