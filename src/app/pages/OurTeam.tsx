import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Linkedin, Quote } from "lucide-react";

const teamData = [
  {
    name: "Uwase Flora",
    role: "Chief Executive Officer",
    image: "/team/Screenshot 2026-03-29 111107.png",
    linkedin: "https://www.linkedin.com/in/uwase-flora-006949281/",
  },
  {
    name: "Shemsa Patience",
    role: "Chief Operations Officer",
    image: "https://images.unsplash.com/photo-1772547397971-22935ae9e140?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    linkedin: "#",
  },
  {
    name: "Twizerimana Fannis",
    role: "Senior Consultant Physiotherapist",
    image: "https://images.unsplash.com/photo-1743896158768-ffbda6f2e9d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    linkedin: "#",
  },
  {
    name: "Peter Mooni Nyangenzi",
    role: "Occupational Therapist Specialist",
    image: "https://images.unsplash.com/photo-1608651172105-659699bd9267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    linkedin: "https://www.linkedin.com/company/risebeyong-organisation/posts/?feedView=all",
  },
  {
    name: "Muhirwa Alex",
    role: "Software Developer",
    image: "https://images.unsplash.com/photo-1689857538296-b6e1a392a91d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    linkedin: "#",
  },
  {
    name: "Celia Fisher",
    role: "Advisor",
    image: "https://images.unsplash.com/photo-1710778044102-56a3a6b69a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    linkedin: "#",
  },
  {
    name: "Farayi Kaseke",
    role: "Project Advisor",
    image: "https://images.unsplash.com/photo-1671450960874-0903baf942c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    linkedin: "#",
  },
];

export default function OurTeam() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      className={`transition-all duration-700 pb-20 md:pb-32 ${fadeIn ? "opacity-100" : "opacity-0"}`}
    >
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-16" style={{ backgroundColor: "#82281a" }}>
        {/* Background elements */}
        <div
          className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] rounded-full opacity-10 blur-[100px]"
          style={{ backgroundColor: "#FFAA00" }}
        />
        <div
          className="absolute top-[20%] left-[-100px] w-[300px] h-[300px] rounded-full opacity-5 blur-[60px]"
          style={{ backgroundColor: "white" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 mb-8 mt-4">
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
              Our Dynamic Team
            </span>
          </div>

          <h1
            className="text-white font-extrabold leading-[1.1] mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)", maxWidth: "1000px" }}
          >
            Passionate Professionals Driving Inclusive Rehabilitation Forward
          </h1>
        </div>
        
        {/* Bottom curve */}
        <div className="absolute -bottom-1 left-0 right-0 h-16 md:h-24" style={{ background: "#fffafa", borderRadius: "100% 100% 0 0 / 100% 100% 0 0" }} />
      </section>

      {/* ═══════════════ NARRATIVE SECTION ═══════════════ */}
      <section className="bg-[#fffafa] pt-6 md:pt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[40px] p-6 md:p-10 shadow-xl shadow-gray-200/50 border border-red-50/50 relative overflow-hidden">
            <Quote className="absolute top-10 right-10 w-24 h-24 opacity-[0.03] text-[#82281a]" />
            
            <h2 className="text-2xl md:text-3xl font-extrabold mb-8" style={{ color: "#82281a" }}>
              Our Expert Commitment
            </h2>
            
            <p className="font-medium leading-[1.9] text-gray-700" style={{ fontSize: "clamp(1.05rem, 1.1vw, 1.25rem)" }}>
              At LIVU Care, our team brings together a shared commitment to rehabilitation, disability inclusion, digital innovation, and community impact. We are building a multidisciplinary organization that combines rehabilitation expertise, caregiver-centered thinking, technology, and strategic leadership to create practical solutions for persons with disabilities and their families. United by a vision of accessible, home-based rehabilitation, our team is dedicated to designing services that are evidence-based, inclusive, and responsive to the realities of the communities we serve across Rwanda and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════ TEAM GRID ═══════════════ */}
      <section className="bg-[#fffafa] pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-extrabold mb-2" style={{ color: "#1a1a1a" }}>
              Meet the Experts
            </h3>
            <div className="w-20 h-1.5 mx-auto rounded-full" style={{ backgroundColor: "#82281a" }}></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10">
            {teamData.map((member, i) => (
              <div 
                key={member.name}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {/* Photo container */}
                <div className="aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-white border-t border-gray-100 flex flex-col justify-between items-start">
                  <div className="w-full flex justify-between items-start gap-4 mb-2">
                    <h4 className="font-extrabold text-lg leading-tight" style={{ color: "#1a1a1a" }}>
                      {member.name}
                    </h4>
                    {member.linkedin !== "#" && (
                      <a 
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
                        style={{ backgroundColor: "#0077b5" }}
                      >
                        <Linkedin size={14} className="text-white" />
                      </a>
                    )}
                  </div>
                  <p className="font-semibold text-xs uppercase tracking-widest" style={{ color: "#b77c00" }}>
                    {member.role}
                  </p>
                  
                  {/* Decorative line */}
                  <div className="w-0 group-hover:w-full h-1 mt-4 transition-all duration-500 rounded-full" style={{ backgroundColor: "#82281a" }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
