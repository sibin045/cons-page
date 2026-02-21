import Navbar from "./components/Navbar";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";

import Hero from "./components/Hero";
import Services from "./components/Services";
import Jobs from "./components/Jobs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <>
    
     
      <Navbar />
      <Hero />
      <Services />
      <Jobs />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}