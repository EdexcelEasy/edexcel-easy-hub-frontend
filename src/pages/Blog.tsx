import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCover from "@/components/blog/BlogCover";
import { blogPosts } from "@/data/blogPosts";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const Blog = () => {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))],
    [],
  );
  const [active, setActive] = useState("All");

  const posts = useMemo(
    () =>
      [...blogPosts]
        .sort((a, b) => b.date.localeCompare(a.date))
        .filter((p) => active === "All" || p.category === active),
    [active],
  );
  const [featured, ...rest] = posts;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header band */}
      <header className="relative pt-28 pb-16 overflow-hidden bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[length:22px_22px] pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#FACC15]/20 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-sky-400/20 blur-2xl pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 relative z-10 text-center"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-5 ring-1 ring-white/20">
            <Sparkles className="w-4 h-4 text-[#FACC15]" />
            Study tips & guides
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            The Edexcel Easy{" "}
            <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg text-[#FACC15]">
              Blog
            </span>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Tips, guides and topic explainers to help you ace your Edexcel IGCSE and IAL exams.
          </p>
        </motion.div>
      </header>

      <main className="py-14">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Category filter */}
          {categories.length > 2 && (
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  aria-pressed={active === cat}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-colors ${
                    active === cat
                      ? "bg-[#1E3A8A] border-[#1E3A8A] text-white"
                      : "bg-card border-[#1E3A8A]/20 text-[#1E3A8A] hover:border-[#FACC15] hover:bg-[#FACC15]/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {!featured && (
            <div className="text-center py-20 text-muted-foreground">
              <BookOpen className="w-10 h-10 mx-auto mb-4 text-[#1E3A8A]/40" />
              No posts here yet. Check back soon.
            </div>
          )}

          {/* Featured post */}
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-14"
            >
              <Link
                to={`/blog/${featured.slug}`}
                className="group grid md:grid-cols-2 bg-card rounded-2xl border-2 border-[#1E3A8A] overflow-hidden hover:shadow-[0_8px_30px_rgba(250,204,21,0.35)] transition-all"
              >
                <BlogCover post={featured} className="h-56 md:h-full min-h-[16rem]" iconSize="w-20 h-20" eager />
                <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 text-xs font-bold rounded-full bg-[#FACC15] text-[#1E3A8A]">
                      Latest
                    </span>
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A]">
                      {featured.category}
                    </span>
                  </div>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1E3A8A] mb-4 group-hover:text-primary transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{featured.excerpt}</p>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {formatDate(featured.date)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {featured.readTime}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A]">
                      Read post
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Other posts */}
          {rest.length > 0 && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, index) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group flex flex-col h-full bg-card rounded-2xl border-2 border-[#1E3A8A] overflow-hidden hover:shadow-[0_8px_30px_rgba(250,204,21,0.35)] hover:-translate-y-1 transition-all"
                  >
                    <BlogCover post={post} className="h-44" />
                    <div className="p-6 flex flex-col flex-1">
                      <span className="self-start px-3 py-1 mb-3 text-xs font-semibold rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A]">
                        {post.category}
                      </span>
                      <h2 className="font-heading text-xl font-bold text-[#1E3A8A] mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-muted-foreground text-sm mb-5 flex-1">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(post.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {post.readTime}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#1E3A8A] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
