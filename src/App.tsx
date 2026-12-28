import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import ScrollToTop from "./components/ScrollToTop";
import FloatingChat from "./components/FloatingChat";
import RouteSeo from "./components/RouteSeo";

const IGCSESubjects = lazy(() => import("./pages/IGCSESubjects"));
const IGCSESubjectDetail = lazy(() => import("./pages/IGCSESubjectDetail"));
const IALSubjects = lazy(() => import("./pages/IALSubjects"));
const IALSubjectDetail = lazy(() => import("./pages/IALSubjectDetail"));
const IGCSEPastPapers = lazy(() => import("./pages/IGCSEPastPapers"));
const IGCSEModularPastPapers = lazy(() => import("./pages/IGCSEModularPastPapers"));
const IGCSEModularPastPaperDetail = lazy(() => import("./pages/IGCSEModularPastPaperDetail"));
const IGCSEPastPaperDetail = lazy(() => import("./pages/IGCSEPastPaperDetail"));
const IALPastPapers = lazy(() => import("./pages/IALPastPapers"));
const IALPastPaperDetail = lazy(() => import("./pages/IALPastPaperDetail"));
const Pricing = lazy(() => import("./pages/Pricing"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const RecordedCourses = lazy(() => import("./pages/RecordedCourses"));
const LiveCourses = lazy(() => import("./pages/LiveCourses"));
const RecordedCourseDetail = lazy(() => import("./pages/RecordedCourseDetail"));
const PredictedPapers = lazy(() => import("./pages/PredictedPapers"));
const Booklets = lazy(() => import("./pages/Booklets"));
const YearWiseBooklets = lazy(() => import("./pages/YearWiseBooklets"));
const Instructors = lazy(() => import("./pages/Instructors"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PaperOptions = lazy(() => import("./pages/PaperOptions"));
const SubjectResources = lazy(() => import("./pages/SubjectResources"));
const IALResourceUnits = lazy(() => import("./pages/IALResourceUnits"));
const IALUnitResources = lazy(() => import("./pages/IALUnitResources"));
const Cheatsheets = lazy(() => import("./pages/Cheatsheets"));
const CheatsheetSubjects = lazy(() => import("./pages/CheatsheetSubjects"));
const WorksheetUnits = lazy(() => import("./pages/WorksheetUnits"));
const WorksheetDetail = lazy(() => import("./pages/WorksheetDetail"));
const PaidWorksheetDetail = lazy(() => import("./pages/PaidWorksheetDetail"));
const Worksheets = lazy(() => import("./pages/Worksheets"));

const queryClient = new QueryClient();

const App = () => (
  // Light or dark theme: follows the visitor's device until they pick one with the header switch
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="theme" disableTransitionOnChange>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <RouteSeo />
        {/* Pages load on demand, so the first visit downloads less */}
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/recorded-courses" element={<RecordedCourses />} />
          <Route path="/recorded-courses/:slug" element={<RecordedCourseDetail />} />
          <Route path="/live-courses" element={<LiveCourses />} />
          {/* The single courses page this replaced */}
          <Route path="/buy-courses" element={<Navigate to="/recorded-courses" replace />} />
          <Route path="/igcse-subjects" element={<IGCSESubjects />} />
          <Route path="/igcse/:subject" element={<IGCSESubjectDetail />} />
          <Route path="/ial-subjects" element={<IALSubjects />} />
          <Route path="/ial/:subject" element={<IALSubjectDetail />} />
          <Route path="/igcse-past-papers" element={<IGCSEPastPapers />} />
          <Route path="/igcse-past-papers/:subject" element={<IGCSEPastPaperDetail />} />
          <Route path="/igcse-modular-past-papers" element={<IGCSEModularPastPapers />} />
          <Route path="/igcse-modular-past-papers/:subject" element={<IGCSEModularPastPaperDetail />} />
          <Route path="/ial-past-papers" element={<IALPastPapers />} />
          {/* Old header link used "it"; send it to the real IT past papers page */}
          <Route path="/ial-past-papers/it" element={<Navigate to="/ial-past-papers/information-technology" replace />} />
          <Route path="/ial-past-papers/:subject" element={<IALPastPaperDetail />} />
          <Route path="/cheatsheets" element={<Cheatsheets />} />
          <Route path="/cheatsheets/:category" element={<CheatsheetSubjects />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/predicted-papers" element={<PredictedPapers />} />
          <Route path="/booklets" element={<Booklets />} />
          <Route path="/year-wise-booklets" element={<YearWiseBooklets />} />
          <Route path="/instructors" element={<Instructors />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/resources/:curriculum/:subject" element={<SubjectResources />} />
          <Route path="/resources/ial/:subject/units" element={<IALResourceUnits />} />
          <Route path="/resources/ial/:subject/unit/:unit" element={<IALUnitResources />} />
          <Route path="/worksheets" element={<Worksheets />} />
          <Route path="/worksheets/:curriculum/:subject" element={<WorksheetUnits />} />
          <Route path="/worksheets/:curriculum/:subject/unit/:unit" element={<WorksheetDetail />} />
          <Route path="/worksheets/:curriculum/:subject/unit/:unit/:slug" element={<PaidWorksheetDetail />} />
          <Route path="/:curriculum/:subject/:paper/:year" element={<PaperOptions />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        <FloatingChat />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </ThemeProvider>
);

export default App;
