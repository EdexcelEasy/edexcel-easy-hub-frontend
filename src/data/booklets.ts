import p1 from "@/assets/booklets/p1.webp";
import p2 from "@/assets/booklets/p2.webp";
import p3 from "@/assets/booklets/p3.webp";
import p4 from "@/assets/booklets/p4.webp";

export interface Booklet {
  title: string;
  /** Cover image */
  img: string;
}

export const chapterWiseBooklets: Booklet[] = [
  { title: "Pure Mathematics 1 [P1]", img: p1 },
  { title: "Pure Mathematics 2 [P2]", img: p2 },
  { title: "Pure Mathematics 3 [P3]", img: p3 },
  { title: "Pure Mathematics 4 [P4]", img: p4 },
];

/** None yet: the page says they are coming soon until the first one is added here */
export const yearWiseBooklets: Booklet[] = [];
