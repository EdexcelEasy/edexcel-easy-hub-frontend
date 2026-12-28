import WorksheetGallery from "@/components/WorksheetGallery";
import { getPredictedPapers, groupBySubject } from "@/data/paidWorksheets";

// Papers come from src/data/paidWorksheets.ts: any paid worksheet marked isPredictedPaper shows up here.
const PredictedPapers = () => (
  <WorksheetGallery
    heading="Predicted"
    highlight="Papers"
    intro="Full papers written by Edexcel Easy in the style of the real exam, sorted by subject. Open a paper to see what's inside and buy it."
    itemName="paper"
    groups={groupBySubject(getPredictedPapers())}
  />
);

export default PredictedPapers;
