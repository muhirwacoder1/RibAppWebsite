import { useRef, useEffect, useState } from "react";
import { ArrowRight, Calendar } from "lucide-react";

const blogs = [
  {
    title: "5 Ways Digital Rehab is Changing Lives in Rwanda",
    category: "Digital Health",
    date: "May 10, 2025",
    excerpt: "Discover how mobile-first rehabilitation tools are breaking down barriers and transforming recovery outcomes in Rwandan communities.",
    image: "https://images.unsplash.com/photo-1653212883766-132e1977a4b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    categoryColor: "#0e5430",
  },
  {
    title: "How Caregivers Are Becoming the Backbone of Home Recovery",
    category: "Caregiving",
    date: "April 22, 2025",
    excerpt: "LIVU Care's caregiver training programs are creating a new generation of empowered home health advocates across Rwanda.",
    image: "https://images.unsplash.com/photo-1686052401814-d0430982f8f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    categoryColor: "#2d8653",
  },
  {
    title: "Inclusive Technology: Designing for People with Disabilities",
    category: "Accessibility",
    date: "March 15, 2025",
    excerpt: "A deep dive into how LIVU Care builds accessible digital tools that truly meet the needs of users with diverse disabilities.",
    image: "https://images.unsplash.com/photo-1576089235406-0612d7bb033e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    categoryColor: "#c9a84c",
  },
];

export function Blogs() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="blogs"
      ref={ref}
      className="py-20 md:py-28"
      style={{ backgroundColor: "white", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <span
              className="inline-block text-sm md:text-base font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-3"
              style={{ backgroundColor: "#e8f5ee", color: "#FFAA00" }}
            >
              Knowledge Hub
            </span>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#1a1a1a" }}>
              Latest Insights
            </h2>
          </div>
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-semibold group"
            style={{ color: "#0e5430" }}
          >
            View All Articles
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <article
              key={blog.title}
              className={`group rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                backgroundColor: "white",
                border: "1px solid #e8f5ee",
                transitionDelay: `${i * 120}ms`,
              }}
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: "#e8f5ee", color: blog.categoryColor }}
                  >
                    {blog.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs" style={{ color: "#999" }}>
                    <Calendar size={12} />
                    {blog.date}
                  </div>
                </div>

                <h3 className="mb-3 font-bold leading-snug" style={{ color: "#1a1a1a", fontSize: "1rem" }}>
                  {blog.title}
                </h3>
                <p className="text-sm mb-4 leading-relaxed" style={{ color: "#111" }}>
                  {blog.excerpt}
                </p>

                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold group/link"
                  style={{ color: "#0e5430" }}
                >
                  Read More
                  <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}