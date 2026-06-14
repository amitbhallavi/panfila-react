import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Portfolio from "../components/Portfolio";
import WhyChooseUs from "../components/WhyChooseUs";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";

export default function PanfilaHome() {
  return (
    <div style={{ background: "#00220D" }}>
      <Navbar />
      <div className="pt-[70px]">
        <Hero />
        <Portfolio />
        <WhyChooseUs />
        <Services />
        <Testimonials />
      </div>
    </div>
  );
}
