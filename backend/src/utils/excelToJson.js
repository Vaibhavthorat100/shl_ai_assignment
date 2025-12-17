import xlsx from "xlsx";
import fs from "fs";
import path from "path";

const EXCEL_PATH = "C:/Users/Dell/Documents/assessments.csv.xlsx";

const OUTPUT_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "processed",
  "assessments.json"
);

// Read Excel
const workbook = xlsx.readFile(EXCEL_PATH);
const sheet = workbook.Sheets[workbook.SheetNames[0]];

// Sheet → JSON (raw, headers preserved)
const rawData = xlsx.utils.sheet_to_json(sheet);

// ONLY fields we need (PDF aligned)
const cleanData = rawData.map(row => ({
  query: row["Query"] || "",
  assessment_url: row["Assessment_url"] || ""
}));

fs.writeFileSync(OUTPUT_PATH, JSON.stringify(cleanData, null, 2));

console.log("✅ JSON regenerated from Excel");
console.log("📊 Total records:", cleanData.length);
