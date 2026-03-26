import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Partners } from "./components/Partners";
import { Uniqueness } from "./components/Uniqueness";
import { WhoWeAre } from "./components/WhoWeAre";
import { Services } from "./components/Services";
import { Values } from "./components/Values";
import { Team } from "./components/Team";
import { Testimonials } from "./components/Testimonials";
import { Blogs } from "./components/Blogs";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Uniqueness />
        <WhoWeAre />
        <Services />
        <Values />
        <Team />
        <Testimonials />
        <Blogs />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
