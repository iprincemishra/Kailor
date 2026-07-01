import Navbar from "@/components/layout/navbar";
import About from "@/components/sections/about";
import Hero from "@/components/sections/hero";

export default function Home() {
  return (
    <main className="bg-background text-text-primary">
      <Navbar />
      <Hero />
      <About />
    </main>
  );
}