import { useRef, useEffect, useState } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router";
import { sanityClient, urlFor } from "../../sanityClient";

export function Blogs() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    sanityClient.fetch(`*[_type == "post"] | order(_createdAt desc)[0...3]`)
      .then((data) => {
        setBlogs(data);
      })
      .catch((err) => {
        console.error("Sanity fetch error:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section
      id="blogs"
      ref={ref}
      className="py-20 md:py-28"
      style={{ backgroundColor: "#b77c00", fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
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
              style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "white", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              Knowledge Hub
            </span>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "white" }}>
              Latest Insights
            </h2>
          </div>
          <Link
            to="/blogs"
            className="flex items-center gap-2 text-sm font-semibold group transition-colors hover:text-[#FFAA00]"
            style={{ color: "white" }}
          >
            View All Articles
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Cards */}
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <p className="font-bold text-white animate-pulse">Loading latest articles...</p>
          </div>
        ) : blogs.length === 0 ? (
          <div className="flex items-center justify-center h-48 bg-[#fffafa] rounded-2xl border-2 border-dashed border-[#fff5f5]">
            <p className="text-gray-500 font-medium">No articles published yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog, i) => (
              <article
                key={blog._id}
                className={`group rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{
                  backgroundColor: "white",
                  border: "1px solid #fff5f5",
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                {/* Image */}
                <div className="h-48 overflow-hidden bg-gray-100">
                  {blog.mainImage && (
                    <img
                      src={urlFor(blog.mainImage).width(600).url()}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full text-[#c9a84c] bg-[#fff5f5]"
                    >
                      {blog.category || "General"}
                    </span>
                    <div className="flex items-center gap-1 text-xs" style={{ color: "#999" }}>
                      <Calendar size={12} />
                      {(blog.publishedAt || blog._createdAt)
                        ? new Date(blog.publishedAt || blog._createdAt).toLocaleDateString()
                        : "Recent"}
                    </div>
                  </div>

                  <h3 className="mb-3 font-bold leading-snug" style={{ color: "#1a1a1a", fontSize: "1rem" }}>
                    {blog.title}
                  </h3>
                  <p className="text-sm mb-4 leading-relaxed line-clamp-3" style={{ color: "#111" }}>
                    {blog.excerpt || "Click to read more about this topic..."}
                  </p>

                  <Link
                    to={`/blog/${blog.slug?.current}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold group/link"
                    style={{ color: "#82281a" }}
                  >
                    Read More
                    <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}