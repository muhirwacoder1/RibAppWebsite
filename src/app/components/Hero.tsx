import { useEffect, useState } from "react";

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[80vh] flex items-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        {/* Darker overlay for left-align readability */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.15) 100%)",
          }}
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

      {/* Content — left aligned */}
      <div
        className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-20"
        style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      >
        <div className="max-w-2xl">

          {/* Small label */}
          <p
            className={`mb-4 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#FFAA00",
            }}
          >
            Home-Based Rehabilitation · Rwanda
          </p>

          {/* Heading — typography preserved */}
          <h1
            className={`text-white mb-6 transition-all duration-700 delay-150 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ fontSize: "clamp(1.75rem, 4.5vw, 3rem)", lineHeight: "1.15", fontWeight: 800 }}
          >
            Bringing rehabilitation<br />
            home across{" "}
            <span style={{ color: "#FFAA00", fontStyle: "italic" }}>Rwanda</span>.
          </h1>

          {/* Subtitle — typography preserved */}
          <p
            className={`text-white/80 mb-10 transition-all duration-700 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ fontSize: "clamp(0.85rem, 1.5vw, 1.05rem)", lineHeight: "1.75", maxWidth: "520px" }}
          >
            LIVU Care helps persons with disabilities and their caregivers
            continue rehabilitation beyond the hospital through digital
            guidance, caregiver training, and direct support from certified
            therapists.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-row items-center gap-5 transition-all duration-700 delay-500 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <a
              href="https://dashboard.livucare.rw/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-base transition-all duration-200 hover:shadow-xl hover:scale-105"
              style={{ backgroundColor: "#FFAA00", color: "#1a1a1a" }}
            >
              Get Started <span style={{ fontSize: "1.1em" }}>→</span>
            </a>
            <a
              href="#footer"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#footer")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 font-semibold text-base text-white transition-all duration-200 hover:text-amber-300"
              style={{ fontSize: "clamp(0.85rem, 1.5vw, 1.05rem)" }}
            >
              Contact Us <span style={{ fontSize: "1.1em" }}>→</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
