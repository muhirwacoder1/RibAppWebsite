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

import { Routes, Route } from "react-router";
import BlogPost from "./pages/BlogPost";
import ServiceDetail from "./pages/ServiceDetail";

export default function App() {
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
          <Route path="/services/:slug" element={<ServiceDetail />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
