import WorksheetGallery from "@/components/WorksheetGallery";
import { getListedWorksheets, groupBySubject } from "@/data/paidWorksheets";

// Every worksheet on sale, one section per level and subject (IAL Physics, IGCSE Chemistry...).
// Sections come from src/data/paidWorksheets.ts: add a worksheet there and it shows up here,
// with a new section if it is the first one for its subject.
const Worksheets = () => (
  <WorksheetGallery
    heading="Our"
    highlight="Worksheets"
    intro="Every Edexcel Easy worksheet in one place, sorted by subject. Open a worksheet to see what's inside and buy it."
    itemName="worksheet"
    groups={groupBySubject(getListedWorksheets())}
  />
);

export default Worksheets;
