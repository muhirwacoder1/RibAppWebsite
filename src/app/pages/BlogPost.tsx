import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { PortableText } from "@portabletext/react";
import { ArrowLeft, Calendar } from "lucide-react";
import { sanityClient, urlFor } from "../../sanityClient";

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

    const fetchPost = async () => {
      try {
        const query = `*[_type == "post" && slug.current == $slug][0]`;
        const result = await sanityClient.fetch(query, { slug });
        setPost(result);
      } catch (error) {
        console.error("Error fetching post from Sanity:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-[#f5f5f5]" style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}>
        <p className="text-xl font-bold text-[#82281a] animate-pulse">Loading Article...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center bg-[#f5f5f5]" style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}>
        <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">Post Not Found</h2>
        <Link to="/" className="text-[#82281a] font-bold border-b-2 border-[#FFAA00]">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-white" style={{ fontFamily: "'Century Gothic', 'AppleGothic', 'Nunito', sans-serif" }}>
      {/* Header section with green background */}
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#82281a" }}>
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <Link
            to="/#blogs"
            className="inline-flex items-center gap-2 mb-8 text-white/80 transition-colors hover:text-[#FFAA00]"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold text-sm">Back to Articles</span>
          </Link>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span
              className="px-3 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-[#FFAA00] text-[#82281a]"
            >
              {post.category || "General"}
            </span>
            <div className="flex items-center gap-1.5 text-white/80 text-sm font-medium">
              <Calendar className="w-4 h-4" />
              {(post.publishedAt || post._createdAt) ? new Date(post.publishedAt || post._createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
              }) : "Recent"}
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-8">
            {post.title}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 md:-mt-16 relative z-10 pb-20">
        {/* Main Image */}
        {post.mainImage && (
          <div className="w-full h-[300px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl mb-12">
            <img
              src={urlFor(post.mainImage).url()}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Content Body */}
        <div className="prose prose-lg md:prose-xl max-w-none prose-headings:font-bold prose-headings:text-[#82281a] prose-a:text-[#FFAA00] prose-img:rounded-2xl">
          {post.body ? (
            <PortableText value={post.body} />
          ) : (
            <p className="text-gray-500 italic">This post has no content.</p>
          )}
        </div>
      </div>
    </article>
  );
}
