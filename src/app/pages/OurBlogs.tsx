import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Calendar, Search } from "lucide-react";
import { sanityClient, urlFor } from "../../sanityClient";

export default function OurBlogs() {
  const [fadeIn, setFadeIn] = useState(false);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Fetch all posts ordered by creation date
    sanityClient
      .fetch(`*[_type == "post"] | order(_createdAt desc)`)
      .then((data) => {
        setBlogs(data);
      })
      .catch((err) => {
        console.error("Sanity fetch error:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div
      style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}
      className={`transition-all duration-700 pb-20 md:pb-32 ${fadeIn ? "opacity-100" : "opacity-0"}`}
    >
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden py-24 md:py-32" style={{ backgroundColor: "#82281a" }}>
        {/* Decorative elements */}
        <div
          className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full opacity-10 blur-[80px]"
          style={{ backgroundColor: "#FFAA00" }}
        />
        <div
          className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] rounded-full opacity-5 blur-[50px]"
          style={{ backgroundColor: "white" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 mb-8 mt-4">
            <span
              className="inline-block px-5 py-2 rounded-full text-sm font-extrabold uppercase tracking-widest shadow-md"
              style={{ backgroundColor: "#b77c00", color: "white" }}
            >
              Knowledge Hub
            </span>
          </div>

          <h1
            className="font-extrabold leading-[1.1] mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", maxWidth: "800px", color: "#FFAA00" }}
          >
            Insights & Stories
          </h1>
          
          <p className="text-white/80 max-w-xl text-lg font-medium leading-relaxed">
            Explore the latest news, success stories, and practical guidance on home-based rehabilitation, disability inclusion, and caregiver empowerment in Rwanda.
          </p>
        </div>
        
        {/* Bottom curve */}
        <div className="absolute -bottom-1 left-0 right-0 h-16 md:h-24 bg-[#fffafa]" style={{ borderRadius: "100% 100% 0 0 / 100% 100% 0 0" }} />
      </section>

      {/* ═══════════════ BLOG GRID ═══════════════ */}
      <section className="bg-[#fffafa] pt-12 md:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <h2 className="text-2xl md:text-3xl font-extrabold" style={{ color: "#1a1a1a" }}>
              All Articles
            </h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <p className="font-bold text-lg animate-pulse" style={{ color: "#82281a" }}>Loading articles...</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 bg-white rounded-3xl border border-gray-100 shadow-sm p-8 text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: "#fff5f5" }}>
                <Search size={24} style={{ color: "#82281a" }} />
              </div>
              <h3 className="text-xl font-bold mb-2">No Articles Found</h3>
              <p className="text-gray-500 font-medium">Articles will appear here once they are published.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {blogs.map((blog, i) => (
                <article
                  key={blog._id}
                  className="group relative bg-white rounded-[32px] overflow-hidden shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border border-gray-50 flex flex-col h-full"
                  style={{ transitionDelay: `${(i % 3) * 100}ms` }}
                >
                  {/* Image Header */}
                  <div className="h-56 overflow-hidden bg-gray-100 relative">
                    {blog.mainImage ? (
                      <img
                        src={urlFor(blog.mainImage).width(800).url()}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-200">
                        <span className="text-gray-400">No Image</span>
                      </div>
                    )}
                    
                    {/* Category Badge overlay */}
                    {blog.category && (
                      <div className="absolute top-5 left-5">
                        <span
                          className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md backdrop-blur-md"
                          style={{ backgroundColor: "rgba(255,255,255,0.9)", color: "#82281a" }}
                        >
                          {blog.category}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold mb-4" style={{ color: "#b77c00" }}>
                      <Calendar size={14} />
                      {(blog.publishedAt || blog._createdAt)
                        ? new Date(blog.publishedAt || blog._createdAt).toLocaleDateString()
                        : "Recent"}
                    </div>

                    <h3 className="text-xl font-extrabold mb-3 leading-snug group-hover:text-[#82281a] transition-colors" style={{ color: "#1a1a1a" }}>
                      {blog.title}
                    </h3>

                    <p className="text-gray-600 font-medium mb-8 leading-relaxed line-clamp-3 text-sm flex-1">
                      {blog.excerpt || "Click to read the full article and learn more."}
                    </p>

                    <Link
                      to={`/blog/${blog.slug?.current}`}
                      className="inline-flex items-center gap-2 font-bold uppercase tracking-widest text-xs transition-colors mt-auto w-fit"
                      style={{ color: "#82281a" }}
                    >
                      Read Full Article
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  
                  {/* Accent Line Bottom */}
                  <div 
                    className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500"
                    style={{ backgroundColor: "#FFAA00" }}
                  />
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
