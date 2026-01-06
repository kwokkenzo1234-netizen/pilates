import { Navbar } from "@/components/pilates/navbar";
import { Hero } from "@/components/pilates/hero";
import { Philosophy } from "@/components/pilates/philosophy";
import { Services } from "@/components/pilates/services";
import { Values } from "@/components/pilates/values";
import { Footer } from "@/components/pilates/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Philosophy />
      <Services />
      <Values />
      <Footer />
    </main>
  );
}
