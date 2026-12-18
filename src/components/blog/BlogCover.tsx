import { Atom, BookOpen, Calculator, FlaskConical, Leaf, Monitor, type LucideIcon } from "lucide-react";
import type { BlogPost } from "@/data/blogPosts";

type CoverStyle = { gradient: string; Icon: LucideIcon };

// Pick a colourful cover from the post's subject, so every post has a picture
// even before a real cover image is added.
const coverFor = (category: string): CoverStyle => {
  const c = category.toLowerCase();
  if (c.includes("physics")) return { gradient: "from-[#1E3A8A] via-[#2563EB] to-[#38BDF8]", Icon: Atom };
  if (c.includes("chem")) return { gradient: "from-[#6D28D9] via-[#8B5CF6] to-[#EC4899]", Icon: FlaskConical };
  if (c.includes("bio")) return { gradient: "from-[#047857] via-[#10B981] to-[#A3E635]", Icon: Leaf };
  if (c.includes("math")) return { gradient: "from-[#B45309] via-[#F59E0B] to-[#FACC15]", Icon: Calculator };
  if (/\b(ict|it|computer)\b/.test(c)) return { gradient: "from-[#0F766E] via-[#14B8A6] to-[#22D3EE]", Icon: Monitor };
  return { gradient: "from-[#1E3A8A] via-[#3B82F6] to-[#FACC15]", Icon: BookOpen };
};

interface BlogCoverProps {
  post: BlogPost;
  className?: string;
  iconSize?: string;
  eager?: boolean;
}

const BlogCover = ({ post, className = "", iconSize = "w-16 h-16", eager = false }: BlogCoverProps) => {
  if (post.coverImage) {
    return (
      <div className={`overflow-hidden bg-muted ${className}`}>
        <img
          src={post.coverImage}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
    );
  }

  const { gradient, Icon } = coverFor(post.category);
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} flex items-center justify-center ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] bg-[length:18px_18px]" />
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/15" />
      <div className="absolute -bottom-12 -left-8 w-32 h-32 rounded-full bg-[#FACC15]/30" />
      <div className="relative rounded-2xl bg-white/15 backdrop-blur-sm p-5 ring-1 ring-white/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
        <Icon className={`${iconSize} text-white drop-shadow`} strokeWidth={1.6} />
      </div>
    </div>
  );
};

export default BlogCover;
