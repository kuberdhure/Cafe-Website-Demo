import Hero from "@/app/components/sections/hero";
import Menu from "@/app/components/sections/menu";
import Testimonials from "@/app/components/sections/testimonials";
import Footer from "@/app/components/sections/footer";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Menu />
      <Testimonials />
      <Footer />
    </main>
  );
}
