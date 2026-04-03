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

import { Routes, Route, useLocation } from "react-router";
import { useEffect } from "react";
import BlogPost from "./pages/BlogPost";
import ServiceDetail from "./pages/ServiceDetail";
import AboutUs from "./pages/AboutUs";
import OurTeam from "./pages/OurTeam";
import OurServices from "./pages/OurServices";

export default function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, [location]);

  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <Navbar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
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
              </>
            }
          />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/services" element={<OurServices />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/team" element={<OurTeam />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
