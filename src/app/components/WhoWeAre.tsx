import { useRef, useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export function WhoWeAre() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-20 md:py-28"
      style={{ backgroundColor: "#fff5f5", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Text */}
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <span
              className="inline-block text-sm md:text-base font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: "#82281a", color: "#FFAA00" }}
            >
              Who We Are
            </span>
            <h2 className="mb-5" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 800, color: "#1a1a1a", lineHeight: 1.2 }}>
              Advancing Inclusive,{" "}
              <span style={{ color: "#82281a" }}>Home-Based Care</span>{" "}
              Across Africa
            </h2>
            <p className="mb-8" style={{ color: "#111", lineHeight: "1.8", fontSize: "1rem" }}>
              LIVU Care is a Rwanda-based organization rethinking how rehabilitation is delivered in Africa. We combine mobile technology, caregiver training, and community partnerships to help people continue care after discharge and return to school, work, and family life with confidence.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              {/* Mission Card */}
              <div
                className="flex items-start gap-4 p-5 rounded-2xl shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ backgroundColor: "#82281a" }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
                  <img src="/target.png" alt="Mission" className="w-6 h-6 object-contain" style={{ filter: "brightness(0) invert(1)" }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1.5" style={{ color: "#FFAA00" }}>Our Mission</h3>
                  <p className="text-sm md:text-[0.95rem] leading-[1.6]" style={{ color: "rgba(255,255,255,0.9)" }}>
                    To make home-based rehabilitation accessible to persons with disabilities and the caregivers who support them.
                  </p>
                </div>
              </div>
              {/* Vision Card */}
              <div
                className="flex items-start gap-4 p-5 rounded-2xl shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                style={{ backgroundColor: "#82281a" }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
                  <img src="/vision.png" alt="Vision" className="w-6 h-6 object-contain" style={{ filter: "brightness(0) invert(1)" }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1.5" style={{ color: "#FFAA00" }}>Our Vision</h3>
                  <p className="text-sm md:text-[0.95rem] leading-[1.6]" style={{ color: "rgba(255,255,255,0.9)" }}>
                    A future where rehabilitation doesn't end at the hospital door and everyone who needs it can continue, at home, in their community.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/team"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-200 hover:opacity-90 hover:shadow-lg group shadow-md"
              style={{ backgroundColor: "#FFAA00", color: "#82281a" }}
            >
              Meet Our Team
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Image & Vision */}
          <div
            className={`relative transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8 mx-auto" style={{ maxWidth: "75%" }}>
              <img
                src="/alex (1).png"
                alt="LIVU Care team and community"
                className="w-full h-auto object-cover rounded-2xl"
              />

            </div>

            {/* Vision card moved to left column */}

            <div
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full -z-10"
              style={{ backgroundColor: "#82281a", opacity: 0.15 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}