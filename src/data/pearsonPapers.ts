// Links to Pearson's own free past paper files on qualifications.pearson.com.
// Nothing is hosted on this site: every link opens the file on Pearson's website.
// Paths copied from Pearson's past paper search (checked 18 December 2026).
// Papers that Pearson keeps locked behind a teacher login are left out on purpose.

import { morePearsonPaperPaths } from "./pearsonPapersMore";

const PEARSON_BASE = "https://qualifications.pearson.com/content/dam/pdf/";

export interface PearsonPaperLinks {
  qp?: string;
  ms?: string;
  data?: string;
  examinerReport?: string;
  // Other files for the same paper, such as the 2B and 2C mark schemes for IGCSE Computer Science Paper 2
  extras?: { label: string; url: string }[];
}

const toPearsonUrl = (path?: string | null) => (path ? encodeURI(PEARSON_BASE + path) : undefined);

// Key: <curriculum>/<subject>/<year folder>/<paper>, e.g. igcse/physics/2024-jun-r/paper1
const pearsonPaperPaths: Record<string, { qp: string; ms: string; data?: string }> = {
  // IGCSE Physics (4PH1)
  "igcse/physics/2025-nov/paper1": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-que-20251114.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-rms-20260122.pdf" },
  "igcse/physics/2025-nov/paper2": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-que-20251120.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-rms-20260122.pdf" },
  "igcse/physics/2025-jun/paper1": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-que-20250523.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-rms-20250821.pdf" },
  "igcse/physics/2025-jun/paper2": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-que-20250617.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-rms-20250821.pdf" },
  "igcse/physics/2025-jun-r/paper1": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-1pr-que-20250523.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-1pr-rms-20250821.pdf" },
  "igcse/physics/2025-jun-r/paper2": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-2pr-que-20250617.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-2pr-rms-20250821.pdf" },
  "igcse/physics/2024-nov/paper1": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-que-20241115.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-rms-20250123.pdf" },
  "igcse/physics/2024-nov/paper2": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-que-20241121.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-rms-20250123.pdf" },
  "igcse/physics/2024-jun/paper1": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-que-20240523.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-rms-20240822.pdf" },
  "igcse/physics/2024-jun/paper2": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-que-20240615.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-rms-20240822.pdf" },
  "igcse/physics/2024-jun-r/paper1": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-1pr-que-20240523.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-1pr-rms-20240822.pdf" },
  "igcse/physics/2024-jun-r/paper2": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-2pr-que-20240615.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-2pr-rms-20240822.pdf" },
  "igcse/physics/2023-nov/paper1": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-que-20231117.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-rms-20240125.pdf" },
  "igcse/physics/2023-nov/paper2": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-que-20231123.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-rms-20240125.pdf" },
  "igcse/physics/2023-jun/paper1": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-que-20230526.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-1p-rms-20230824.pdf" },
  "igcse/physics/2023-jun/paper2": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-que-20230617.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-2p-rms-20230824.pdf" },
  "igcse/physics/2023-jun-r/paper1": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-1pr-que-20230526.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-1pr-rms-20230824.pdf" },
  "igcse/physics/2023-jun-r/paper2": { qp: "International-GCSE/Physics/2017/Exam-materials/4ph1-2pr-que-20230617.pdf", ms: "International-GCSE/Physics/2017/Exam-materials/4ph1-2pr-rms-20230824.pdf" },
  "igcse/physics/2023-jan/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4ph1-1p-que-20230114.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-1p-rms-20230302.pdf" },
  "igcse/physics/2023-jan/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4ph1-2p-que-20230121.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-2p-rms-20230302.pdf" },
  "igcse/physics/2023-jan-r/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4ph1-1pr-que-20230114.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-1pr-rms-20230302.pdf" },
  "igcse/physics/2023-jan-r/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4ph1-2pr-que-20230121.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-2pr-rms-20230302.pdf" },
  "igcse/physics/2022-jun/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4ph1-1p-que-20220610.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-1p-rms-20220825.pdf" },
  "igcse/physics/2022-jun/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4ph1-2p-que-20220624.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-2p-rms-20220825.pdf" },
  "igcse/physics/2022-jun-r/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4ph1-1pr-que-20220610.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-1pr-rms-20220825.pdf" },
  "igcse/physics/2022-jun-r/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4ph1-2pr-que-20220624.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-2pr-rms-20220825.pdf" },
  "igcse/physics/2022-jan/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1P_que_20220113.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20220303.pdf" },
  "igcse/physics/2022-jan/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2P_que_20220119.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2P_rms_20220303.pdf" },
  "igcse/physics/2022-jan-r/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_que_20220113.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_rms_20220303.pdf" },
  "igcse/physics/2022-jan-r/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_que_20220119.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_rms_20220303.pdf" },
  "igcse/physics/2021-nov/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1P_que_20211113.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-1p-rms-20220224.pdf" },
  "igcse/physics/2021-nov/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2P_que_20211124.pdf", ms: "International GCSE/Physics/2017/exam-materials/4ph1-2p-rms-20220224.pdf" },
  "igcse/physics/2021-jun/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1P_que_20210428.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20210604.pdf" },
  "igcse/physics/2021-jun/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4ph1-2p-que-20210430.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2P_rms_20210604.pdf" },
  "igcse/physics/2021-jan/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1P_que_20210304.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1P_msc_20210304.pdf" },
  "igcse/physics/2021-jan/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2P_que_20210304.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2P_msc_20210304.pdf" },
  "igcse/physics/2021-jan-r/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_que_20210304.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_msc_20210304.pdf" },
  "igcse/physics/2021-jan-r/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_que_20210304.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_msc_20210304.pdf" },
  "igcse/physics/2020-nov/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1P_que_20201114.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1P_msc_20210211.pdf" },
  "igcse/physics/2020-nov/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2P_que_20201124.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2P_msc_20210211.pdf" },
  "igcse/physics/2020-nov-r/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_que_20201114.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_msc_20210211.pdf" },
  "igcse/physics/2020-nov-r/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_que_20201124.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_msc_20210211.pdf" },
  "igcse/physics/2020-jan/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1P_que_20200305.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20200305.pdf" },
  "igcse/physics/2020-jan/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2P_que_20200305.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2P_rms_20200305.pdf" },
  "igcse/physics/2020-jan-r/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_que_20200305.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_rms_20200305.pdf" },
  "igcse/physics/2020-jan-r/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_que_20200305.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_rms_20200305.pdf" },
  "igcse/physics/2019-jun/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1P_que_20190523.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1P_rms_20190822.pdf" },
  "igcse/physics/2019-jun/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2P_que_20190615.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2P_rms_20190822.pdf" },
  "igcse/physics/2019-jun-r/paper1": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_que_20190523.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_1PR_rms_20190822.pdf" },
  "igcse/physics/2019-jun-r/paper2": { qp: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_que_20190615.pdf", ms: "International GCSE/Physics/2017/exam-materials/4PH1_2PR_rms_20190822.pdf" },
  // IGCSE ICT (4IT1)
  "igcse/ict/2025-nov/paper1": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-que-20251107.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-rms-20260122.pdf" },
  "igcse/ict/2025-nov/paper2": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-que-20251115.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-rms-20260122.pdf", data: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/data-files-and-notes-for-centres-4it1-02-november-2025.zip" },
  "igcse/ict/2025-jun/paper1": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-que-20250509.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-rms-20250821.pdf" },
  "igcse/ict/2025-jun/paper2": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-que-20250607.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-rms-20250821.pdf" },
  "igcse/ict/2024-nov/paper1": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-que-20241108.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-rms-20250123.pdf" },
  "igcse/ict/2024-nov/paper2": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-que-20241116.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-rms-20250123.pdf", data: "International GCSE/Information and Communication Technology/2017/Exam-materials/data-files-and-notes-for-centres-4it1-02-november-2024.zip" },
  "igcse/ict/2024-jun/paper1": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-que-20240510.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-rms-20240822.pdf" },
  "igcse/ict/2024-jun/paper2": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-que-20240525.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-rms-20240822.pdf", data: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1 02 DATA FILES.zip" },
  "igcse/ict/2023-nov/paper1": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-que-20231110.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-rms-20240125.pdf" },
  "igcse/ict/2023-nov/paper2": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-que-20231118.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-rms-20240125.pdf", data: "International GCSE/Information and Communication Technology/2017/Exam-materials/4it1-02-data-files-2311.zip" },
  "igcse/ict/2023-jun/paper1": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-que-20230516.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-01-rms-20230824.pdf" },
  "igcse/ict/2023-jun/paper2": { qp: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-que-20230527.pdf", ms: "International-GCSE/Information-and-Communication-Technology/2017/Exam-materials/4it1-02-rms-20230824.pdf", data: "International GCSE/Information and Communication Technology/2017/Exam-materials/4it1-02-data-files.zip" },
  "igcse/ict/2022-jun/paper1": { qp: "International GCSE/Information and Communication Technology/2017/Exam-materials/4it1-01-que-20220517.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4it1-01-rms-20220825.pdf" },
  "igcse/ict/2022-jun/paper2": { qp: "International GCSE/Information and Communication Technology/2017/Exam-materials/4it1-02-que-20220528.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4it1-02-rms-20220825.pdf", data: "International GCSE/Information and Communication Technology/2017/Exam-materials/data-files-and-notes-for-centres-4it1-02-june-2022.zip" },
  "igcse/ict/2021-nov/paper1": { qp: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_01_que_20211124.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4it1-01-rms-20220224.pdf" },
  "igcse/ict/2021-nov/paper2": { qp: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_02_que_20211109.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4it1-02-rms-20220224.pdf", data: "International GCSE/Information and Communication Technology/2017/Exam-materials/data-files-and-notes-for-centres-4it1-02-novemeber-2021.zip" },
  "igcse/ict/2021-jun/paper1": { qp: "International GCSE/Information and Communication Technology/Exam-materials/4IT1_01_que_20210428.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_01_rms_20210604.pdf" },
  "igcse/ict/2021-jun/paper2": { qp: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_02_que_20210427.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_02_rms_20210604.pdf", data: "International GCSE/Information and Communication Technology/2017/Exam-materials/data-files-and-notes-for-centres-4it1-02-summer-2021.zip" },
  "igcse/ict/2020-nov/paper1": { qp: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_01_que_20201113.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_01_msc_20210211.pdf" },
  "igcse/ict/2020-nov/paper2": { qp: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_02_que_20201117.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_02_msc_20210211.pdf", data: "International GCSE/Information and Communication Technology/2017/Exam-materials/data-files-and-notes-for-centres-4it1-02-november-2020.zip" },
  "igcse/ict/2019-jun/paper1": { qp: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_01_que_20190514.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_01_rms_20190822.pdf" },
  "igcse/ict/2019-jun/paper2": { qp: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_02_que_20190506.pdf", ms: "International GCSE/Information and Communication Technology/2017/Exam-materials/4IT1_02_msc_20190822.pdf", data: "International GCSE/Information and Communication Technology/2017/Exam-materials/Data_Files_and_Notes_for_Centres-4IT1_02-June_2019_1.0.zip" },
};

export const getPearsonPaperLinks = (key: string): PearsonPaperLinks | null => {
  const entry = pearsonPaperPaths[key];
  if (entry) {
    return { qp: toPearsonUrl(entry.qp), ms: toPearsonUrl(entry.ms), data: toPearsonUrl(entry.data) };
  }
  const more = morePearsonPaperPaths[key];
  if (!more) return null;
  const [qp, ms, data, extras, examinerReport] = more;
  return {
    qp: toPearsonUrl(qp),
    ms: toPearsonUrl(ms),
    data: toPearsonUrl(data),
    examinerReport: toPearsonUrl(examinerReport),
    extras: (extras || []).map(([label, path]) => ({ label, url: encodeURI(PEARSON_BASE + path) })),
  };
};

// All Pearson links, for checking that they still open.
export const allPearsonPaperUrls = (): string[] => [
  ...Object.values(pearsonPaperPaths).flatMap((e) => [e.qp, e.ms, e.data]),
  ...Object.values(morePearsonPaperPaths).flatMap(([qp, ms, data, extras, examinerReport]) => [qp, ms, data, examinerReport, ...(extras || []).map((x) => x[1])]),
]
  .filter((p): p is string => Boolean(p))
  .map((p) => encodeURI(PEARSON_BASE + p));
