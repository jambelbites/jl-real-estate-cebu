import AboutContact from "@/components/AboutContact";
import Footer from "@/components/Footer";
import FloatingMessenger from "@/components/FloatingMessenger";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PropertyListings from "@/components/PropertyListings";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PropertyListings />
        <AboutContact />
      </main>
      <Footer />
      <FloatingMessenger />
    </>
  );
}
