import ReviewCard from "@/app/components/review-card";

const reviews = [
  { quote: "The kind of place that turns one coffee into a very long catch-up.", name: "Aanya S.", detail: "Regular at 96 East" },
  { quote: "Beautiful food, lovely people, and a calm little corner of the city.", name: "Rohan M.", detail: "Weekend visitor" },
  { quote: "Every detail feels thoughtful — from the coffee to the last bite.", name: "Meera K.", detail: "Food lover" },
  { quote: "A warm, easy-going spot I keep coming back to with friends.", name: "Kabir P.", detail: "Neighbourhood guest" },
];

export default function Testimonials() {
  return (
    <section className="bg-[#e4e4b7] px-6 py-20 md:px-12 md:py-28 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.28em] text-primary/65">Kind words</p>
            <h2 className="mt-4 font-heading text-5xl leading-[0.95] tracking-tight text-primary sm:text-6xl">
              Made for good days
            </h2>
          </div>
          <p className="max-w-sm font-body text-sm leading-6 text-primary/70 md:text-right">
            A few notes from the people who make 96 East feel like home.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}
