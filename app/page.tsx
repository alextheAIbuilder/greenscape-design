import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Seasonal from "./components/Seasonal";
import DroughtShowcase from "./components/DroughtShowcase";
import Testimonials from "./components/Testimonials";
import ConsultationForm from "./components/ConsultationForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <Seasonal />
      <DroughtShowcase />
      <Testimonials />
      <ConsultationForm />
      <Footer />
    </main>
  );
}
