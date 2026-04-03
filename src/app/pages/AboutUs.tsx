import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Quote } from "lucide-react";

export default function AboutUs() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setFadeIn(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      className={`transition-all duration-700 pb-20 md:pb-32 ${fadeIn ? "opacity-100" : "opacity-0"}`}
    >
      {/* ═══════════════ HERO MAP ═══════════════ */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20" style={{ backgroundColor: "#82281a" }}>
        {/* Decorative elements */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-[80px]"
          style={{ backgroundColor: "#FFAA00" }}
        />
        <div
          className="absolute bottom-[-100px] left-[-100px] w-[300px] h-[300px] rounded-full opacity-5 blur-[50px]"
          style={{ backgroundColor: "white" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 mb-8 mt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white/80 hover:text-[#FFAA00] transition-colors w-fit"
            >
              <img src="/previous.png" alt="Back" className="w-5 h-5 object-contain" />
              <span className="font-bold text-sm tracking-wide">Back to Home</span>
            </Link>

            <span
              className="inline-block px-5 py-2 rounded-full text-sm font-extrabold uppercase tracking-widest shadow-md"
              style={{ backgroundColor: "#b77c00", color: "white" }}
            >
              About Us
            </span>
          </div>

          <h1
            className="text-white font-extrabold leading-[1.1] mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)", maxWidth: "800px" }}
          >
            Transforming Home-Based Rehabilitation Through Digital Innovation.
          </h1>
        </div>
        
        {/* Bottom curve */}
        <div className="absolute -bottom-1 left-0 right-0 h-16 md:h-24" style={{ background: "white", borderRadius: "40px 40px 0 0" }} />
      </section>

      {/* ═══════════════ MAIN CONTENT ═══════════════ */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Left Column (Text) */}
            <div className="lg:col-span-6 order-2 lg:order-1 pt-6">
              <p className="text-xl md:text-2xl font-bold leading-relaxed mb-10" style={{ color: "#82281a" }}>
                LIVU organisation is a Rwanda-based digital rehabilitation organization using mobile technology to make rehabilitation more accessible, affordable, and community-based.
              </p>

              <p className="mb-12 font-medium leading-[1.9]" style={{ color: "#333", fontSize: "1.05rem" }}>
                Through our mobile application, we support persons with disabilities, caregivers, and communities with guided home-based rehabilitation, caregiver education, progress follow-up, and access to rehabilitation support beyond the hospital, bringing continuous care closer to home and enabling greater dignity, independence, and participation in everyday life.
              </p>

              <div className="h-px w-full bg-gray-200 mb-12"></div>

              <span
                className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 w-fit"
                style={{ backgroundColor: "#fff5f5", color: "#82281a" }}
              >
                Why It Matters
              </span>
              <h2 className="text-3xl font-extrabold mb-3" style={{ color: "#1a1a1a" }}>
                Why Rehabilitation Must Move Beyond the Hospital
              </h2>
              <h3 className="text-xl font-bold mb-6" style={{ color: "#b77c00" }}>
                Home-Based Care, Lasting Impact
              </h3>

              <div className="space-y-6 text-gray-700 leading-[1.85] font-medium" style={{ fontSize: "1.05rem" }}>
                <p>
                  At LIVU Care, we believe access to rehabilitation should not depend on location, income, or the availability of a hospital bed. Our work responds to a critical reality: many persons with disabilities and their caregivers still face major barriers to continuous rehabilitation, especially in underserved communities.
                </p>
                <p>
                  Through digital innovation, home-based care, and community support, we are creating a more accessible, affordable, and sustainable rehabilitation model. To build a more inclusive future, rehabilitation must move beyond hospital walls and reach people where they live.
                </p>
                <p>
                  We build pathways to dignity, function, and participation. By combining rehabilitation expertise, caregiver empowerment, and technology, we support children and adults with disabilities to continue their rehabilitation at home, strengthen independence, and participate more fully in school, work, family, and community life.
                </p>
                <p>
                  We are equally committed to uplifting caregivers, especially mothers, with the knowledge, tools, and support they need to care with confidence and hope.
                </p>
                <p>
                  Our commitment goes beyond service delivery. We are building a movement for inclusive rehabilitation in Africa, one that values partnership, innovation, and lasting social impact. Without home- and community-based rehabilitation, recovery is delayed, functional ability declines, and children and adults are excluded from school, work, and community life.
                </p>
                <p className="font-bold text-lg" style={{ color: "#1a1a1a" }}>
                  LIVU Care exists to help redefine what rehabilitation can look like in Rwanda and beyond: closer to home, centered on people, and designed for lasting impact.
                </p>
              </div>
            </div>

            {/* Right Column (Image & Quote) */}
            <div className="lg:col-span-6 order-1 lg:order-2 lg:sticky lg:top-32 mt-0 md:-mt-32 z-20">
              {/* Main Image */}
              <div 
                className="rounded-[30px] overflow-hidden shadow-2xl relative bg-white border-4 md:border-8 border-white"
                style={{ height: "auto", aspectRatio: "4/5" }}
              >
                <img
                  src="/team/Screenshot 2026-03-29 111107.png"
                  alt="LIVU Care Team"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                
                {/* Decorative Accent on image */}
                <div 
                  className="absolute bottom-0 right-0 w-24 h-24 rounded-tl-[30px] flex items-center justify-center shadow-inner"
                  style={{ backgroundColor: "#FFAA00" }}
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#82281a" }}></div>
                  </div>
                </div>
              </div>

              {/* Founder Quote */}
              <div 
                className="mt-10 rounded-3xl p-8 relative overflow-hidden" 
                style={{ backgroundColor: "#faf6f5", border: "1px solid #fee2e2" }}
              >
                <Quote 
                  className="absolute top-6 right-6 w-20 h-20 opacity-5 -z-0" 
                  style={{ color: "#82281a" }}
                  fill="currentColor"
                />
                
                <div className="relative z-10">
                  <p 
                    className="italic font-bold text-lg leading-relaxed mb-6" 
                    style={{ color: "#82281a" }}
                  >
                    "We are building a movement for inclusive rehabilitation in Africa, one that values partnership, innovation, and lasting social impact."
                  </p>
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
                      style={{ backgroundColor: "#b77c00", color: "white" }}
                    >
                      UF
                    </div>
                    <div>
                      <p className="font-extrabold text-[#1a1a1a]">Uwase Flora</p>
                      <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: "#FFAA00" }}>
                        CEO & Founder, LIVU Care
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
