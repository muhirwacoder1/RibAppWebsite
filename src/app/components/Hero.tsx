import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScroll = () => {
    const el = document.querySelector("#partners");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 z-10"
          style={{ background: "rgba(14, 84, 48, 0.72)" }}
        />
        <img
          src="https://images.unsplash.com/photo-1683274104917-9e496e49eabb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Rehabilitation background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div
        className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 text-center"
        style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      >
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 transition-all duration-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ backgroundColor: "rgba(201, 168, 76, 0.25)", color: "#c9a84c", border: "1px solid rgba(201, 168, 76, 0.4)" }}
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#c9a84c" }} />
          Rwanda's Digital Rehabilitation Platform
        </div>

        <h1
          className={`text-white mb-6 transition-all duration-700 delay-150 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: "1.15", fontWeight: 800 }}
        >
          Transforming Home Rehabilitation Through{" "}
          <span style={{ color: "#c9a84c" }}>Digital Innovation</span> in Africa
        </h1>

        <p
          className={`text-white/80 mx-auto mb-10 transition-all duration-700 delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ fontSize: "clamp(0.95rem, 2vw, 1.15rem)", lineHeight: "1.75", maxWidth: "680px" }}
        >
          LIVU Care empowers people with disabilities to live with dignity and independence
          by bringing affordable, accessible rehabilitation into the heart of their homes—supporting
          not just individuals, but the families and communities around them.
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-500 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <a
            href="#services"
            onClick={(e) => { e.preventDefault(); document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-8 py-3.5 rounded-full font-semibold text-base transition-all duration-200 hover:shadow-xl hover:scale-105"
            style={{ backgroundColor: "white", color: "#0e5430" }}
          >
            Get Started
          </a>
          <a
            href="#about"
            onClick={(e) => { e.preventDefault(); document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-8 py-3.5 rounded-full font-semibold text-base text-white transition-all duration-200 hover:bg-white/10"
            style={{ border: "2px solid rgba(255,255,255,0.6)" }}
          >
            Learn More
          </a>
        </div>

        {/* Stats */}
        <div
          className={`mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto transition-all duration-700 delay-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {[
            { value: "500+", label: "Patients Served" },
            { value: "12+", label: "Partner Clinics" },
            { value: "7", label: "Districts Reached" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-white/70 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={handleScroll}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/70 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
