import { useRef, useEffect, useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is LIVU Care?",
    answer:
      "LIVU Care is a Rwanda-based digital rehabilitation organization that uses mobile technology to bring accessible, affordable home-based rehabilitation care to people with disabilities and their families. We connect patients with certified physiotherapists and occupational therapists through our digital platform.",
  },
  {
    question: "How does digital rehabilitation work?",
    answer:
      "Digital rehabilitation uses our mobile app and online platform to deliver guided exercise programs, video consultations with certified therapists, progress tracking, and educational resources — all from the comfort of your home. Caregivers and patients can access sessions anytime, anywhere in Rwanda.",
  },
  {
    question: "Is the platform available in rural areas of Rwanda?",
    answer:
      "Yes! LIVU Care is specifically designed with rural communities in mind. Our platform works on low-bandwidth connections and basic smartphones, ensuring that patients in remote areas across Rwanda's 30 districts can access quality rehabilitation services.",
  },
  {
    question: "How can I become a LIVU Care caregiver?",
    answer:
      "To become a LIVU Care caregiver, you can register through our platform or contact us directly. We offer structured training programs that equip family members and professional caregivers with the skills, knowledge, and confidence to support rehabilitation effectively at home.",
  },
  {
    question: "Is the online consultation service free?",
    answer:
      "LIVU Care offers a range of flexible plans designed to be affordable for Rwandan households. Some introductory consultations may be offered at no cost. We work with partner organizations to subsidize services for underserved communities. Contact us to find the plan that best fits your needs.",
  },
];

export function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      ref={ref}
      id="faq"
      className="py-20 md:py-28"
      style={{ backgroundColor: "white", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span
            className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "#e8f5ee", color: "#0e5430" }}
          >
            Got Questions?
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#1a1a1a" }}>
            Frequently Asked Questions
          </h2>
          <p className="mt-3 mx-auto" style={{ color: "#666", maxWidth: "500px", lineHeight: "1.7" }}>
            Everything you need to know about LIVU Care and our services.
          </p>
        </div>

        {/* Accordion */}
        <div
          className={`space-y-3 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {faqs.map((faq, i) => (
            <div
              key={faq.question}
              className="rounded-2xl overflow-hidden transition-all duration-300"
              style={{
                border: openIndex === i ? "1.5px solid #0e5430" : "1.5px solid #e8f5ee",
                backgroundColor: openIndex === i ? "#f9fdfb" : "white",
              }}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left transition-all duration-200 hover:bg-[#e8f5ee]/40"
                aria-expanded={openIndex === i}
              >
                <span
                  className="font-semibold pr-4"
                  style={{ color: openIndex === i ? "#0e5430" : "#1a1a1a", fontSize: "0.97rem" }}
                >
                  {faq.question}
                </span>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200"
                  style={{
                    backgroundColor: openIndex === i ? "#0e5430" : "#e8f5ee",
                    color: openIndex === i ? "white" : "#0e5430",
                  }}
                >
                  {openIndex === i ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>

              <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                  maxHeight: openIndex === i ? "300px" : "0px",
                  opacity: openIndex === i ? 1 : 0,
                }}
              >
                <p className="px-6 pb-6 leading-relaxed" style={{ color: "#555", fontSize: "0.93rem", lineHeight: "1.8" }}>
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <p style={{ color: "#666", fontSize: "0.95rem" }}>
            Still have questions?{" "}
            <a
              href="#footer"
              onClick={(e) => { e.preventDefault(); document.querySelector("#footer")?.scrollIntoView({ behavior: "smooth" }); }}
              className="font-semibold underline underline-offset-2 transition-colors"
              style={{ color: "#0e5430" }}
            >
              Contact our team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
