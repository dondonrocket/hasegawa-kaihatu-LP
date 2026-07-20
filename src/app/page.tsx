import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div style={{ overflowX: "hidden" }}>
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
