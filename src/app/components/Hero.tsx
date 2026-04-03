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
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 z-10"
          style={{ background: "rgba(0, 0, 0, 0.6)" }}
        />
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/hero-image.jpg"
          className="w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div
        className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 text-center mt-20 md:mt-28"
        style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      >

        <h1
          className={`text-white mb-6 transition-all duration-700 delay-150 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          style={{ fontSize: "clamp(1.75rem, 4.5vw, 3rem)", lineHeight: "1.15", fontWeight: 800 }}
        >
          Transforming home-based rehabilitation for persons with disabilities, through{" "}
          <span style={{ color: "#FFAA00" }}>digital innovation</span> in Africa
        </h1>

        <p
          className={`text-white/80 mx-auto mb-10 transition-all duration-700 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          style={{ fontSize: "clamp(0.85rem, 1.5vw, 1.05rem)", lineHeight: "1.75", maxWidth: "680px" }}
        >
          LIVU Care is a digital rehabilitation organization empowering persons with disabilities, caregivers, and communities through accessible, affordable, and home-based rehabilitation solutions that promote dignity, independence, and full participation in everyday life.
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 md:mb-24 transition-all duration-700 delay-500 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
        >
          <a
            href="#services"
            onClick={(e) => { e.preventDefault(); document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-8 py-3.5 rounded-full font-semibold text-base transition-all duration-200 hover:shadow-xl hover:scale-105"
            style={{ backgroundColor: "white", color: "#82281a" }}
          >
            Get Started
          </a>
          <a
            href="#partners"
            onClick={(e) => { e.preventDefault(); document.querySelector("#partners")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-8 py-3.5 rounded-full font-semibold text-base text-white transition-all duration-200 hover:bg-white/10"
            style={{ border: "2px solid rgba(255,255,255,0.6)" }}
          >
            Partner With Us
          </a>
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
