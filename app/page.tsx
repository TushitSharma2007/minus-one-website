import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturesSection from "@/components/FeaturesSection";
import BookingSection from "@/components/BookingSection";
import RatesSection from "@/components/RatesSection";
import GallerySection from "@/components/GallerySection";
import GamesSection from "@/components/GamesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturesSection />
      <BookingSection />
      <RatesSection />
      <GallerySection />
      <GamesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
