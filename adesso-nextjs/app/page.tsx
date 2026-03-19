import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CosaFacciamo from "@/components/CosaFacciamo";
import ChiSiamo from "@/components/ChiSiamo";
import SuCosaLavoriamo from "@/components/SuCosaLavoriamo";
import Contattaci from "@/components/Contattaci";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CosaFacciamo />
        <ChiSiamo />
        <SuCosaLavoriamo />
        <Contattaci />
      </main>
      <Footer />
    </>
  );
}
