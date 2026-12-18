import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Clock, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCover from "@/components/blog/BlogCover";
import { blogPosts } from "@/data/blogPosts";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-32 pb-24 container mx-auto px-4 text-center">
          <BookOpen className="w-12 h-12 mx-auto mb-4 text-[#1E3A8A]/40" />
          <h1 className="font-heading text-3xl font-bold text-[#1E3A8A] mb-4">Post not found</h1>
          <p className="text-muted-foreground mb-6">This post may have moved or been removed.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white font-semibold hover:bg-[#1E3A8A]/90">
            <ArrowLeft className="w-4 h-4" />
            Back to the blog
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const renderMarkdown = (content: string) => {
    const lines = content.split("\n");
    const elements: JSX.Element[] = [];
    let inTable = false;
    let tableRows: string[][] = [];
    let tableHeaders: string[] = [];
    let inList = false;
    let listItems: string[] = [];
    let listType: "ul" | "ol" = "ul";

    const flushList = () => {
      if (listItems.length > 0) {
        const Tag = listType;
        elements.push(
          <Tag key={`list-${elements.length}`} className={`${listType === "ol" ? "list-decimal" : "list-disc"} pl-6 mb-6 space-y-2 text-foreground/90 marker:text-[#1E3A8A] marker:font-semibold`}>
            {listItems.map((item, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
            ))}
          </Tag>
        );
        listItems = [];
        inList = false;
      }
    };

    const flushTable = () => {
      if (tableRows.length > 0) {
        elements.push(
          <div key={`table-${elements.length}`} className="overflow-x-auto mb-8 rounded-xl border-2 border-[#1E3A8A]/20">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#1E3A8A] text-white">
                  {tableHeaders.map((h, i) => (
                    <th key={i} className="border border-[#1E3A8A] px-4 py-2 text-left font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    {row.map((cell, j) => (
                      <td key={j} className="border border-border px-4 py-2 text-foreground/90">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
        tableHeaders = [];
        inTable = false;
      }
    };

    const formatInline = (text: string) => {
      return text
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/`(.+?)`/g, '<code class="bg-muted px-1 py-0.5 rounded text-sm">$1</code>');
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Table row
      if (line.startsWith("|") && line.endsWith("|")) {
        const cells = line.split("|").filter(Boolean).map((c) => c.trim());
        if (cells.every((c) => /^[-]+$/.test(c))) continue; // separator row
        if (!inTable) {
          flushList();
          inTable = true;
          tableHeaders = cells;
        } else {
          tableRows.push(cells);
        }
        continue;
      } else if (inTable) {
        flushTable();
      }

      // Heading
      if (line.startsWith("###")) {
        flushList();
        elements.push(
          <h3 key={i} className="font-heading text-xl font-bold text-[#1E3A8A] mt-8 mb-3">
            {line.replace(/^###\s*/, "")}
          </h3>
        );
        continue;
      }
      if (line.startsWith("##")) {
        flushList();
        elements.push(
          <h2 key={i} className="font-heading text-2xl font-bold text-[#1E3A8A] mt-12 mb-5 pl-4 border-l-4 border-[#FACC15]">
            {line.replace(/^##\s*/, "")}
          </h2>
        );
        continue;
      }

      // List items
      if (line.startsWith("- ")) {
        if (!inList || listType !== "ul") {
          flushList();
          inList = true;
          listType = "ul";
        }
        listItems.push(line.replace(/^- /, ""));
        continue;
      }
      if (/^\d+\.\s/.test(line)) {
        if (!inList || listType !== "ol") {
          flushList();
          inList = true;
          listType = "ol";
        }
        listItems.push(line.replace(/^\d+\.\s/, ""));
        continue;
      }

      // Empty line
      if (line.trim() === "") {
        flushList();
        continue;
      }

      // Paragraph
      flushList();
      elements.push(
        <p key={i} className="text-foreground/90 text-[1.05rem] leading-8 mb-5" dangerouslySetInnerHTML={{ __html: formatInline(line) }} />
      );
    }

    flushList();
    flushTable();
    return elements;
  };

  const morePosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header band */}
      <header className="relative pt-28 pb-14 overflow-hidden bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[length:22px_22px] pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#FACC15]/20 blur-2xl pointer-events-none" />
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <Link to="/blog" className="flex w-fit items-center gap-2 text-white/80 hover:text-[#FACC15] mb-8 text-sm font-medium transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to the blog
          </Link>
          <span className="inline-block text-xs font-bold text-[#1E3A8A] bg-[#FACC15] px-3 py-1 rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
            {post.title}
          </h1>
          <p className="text-white/80 text-base md:text-lg max-w-3xl mb-6">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {new Date(post.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>
        </div>
      </header>

      <main className="pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Cover picture overlapping the header */}
          <BlogCover
            post={post}
            className="-mt-6 h-48 md:h-72 rounded-2xl border-4 border-background shadow-xl"
            iconSize="w-20 h-20"
            eager
          />

          <article className="mt-10 bg-card rounded-2xl border border-border shadow-sm px-4 py-6 sm:px-6 sm:py-8 md:px-12 md:py-12">
            <div className="prose-custom break-words">{renderMarkdown(post.content)}</div>
          </article>

          {/* Call to action */}
          <div className="mt-12 rounded-2xl bg-[#FACC15]/15 border-2 border-[#FACC15] p-6 sm:p-8 text-center">
            <h2 className="font-heading text-2xl font-bold text-[#1E3A8A] mb-2">Ready to practise?</h2>
            <p className="text-muted-foreground mb-5">Put this into practice with past papers and worksheets.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/igcse-past-papers" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white font-semibold hover:bg-[#1E3A8A]/90 transition-colors">
                IGCSE past papers
              </Link>
              <Link to="/ial-past-papers" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#1E3A8A] border-2 border-[#1E3A8A] font-semibold hover:bg-[#1E3A8A]/5 transition-colors">
                IAL past papers
              </Link>
            </div>
          </div>

          {/* More posts */}
          {morePosts.length > 0 && (
            <section className="mt-16">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1E3A8A] mb-8 text-center">
                Keep{" "}
                <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">reading</span>
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {morePosts.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/blog/${p.slug}`}
                    className="group flex flex-col bg-card rounded-2xl border-2 border-[#1E3A8A] overflow-hidden hover:shadow-[0_8px_30px_rgba(250,204,21,0.35)] transition-all"
                  >
                    <BlogCover post={p} className="h-32" iconSize="w-10 h-10" />
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="font-heading font-bold text-[#1E3A8A] mb-2 flex-1">{p.title}</h3>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#1E3A8A]">
                        Read post <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
