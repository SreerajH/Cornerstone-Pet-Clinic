import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LateNightPromise from "@/components/LateNightPromise";
import Services from "@/components/Services";
import Doctor from "@/components/Doctor";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LateNightPromise />
        <Services />
        <Doctor />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </>
  );
}
