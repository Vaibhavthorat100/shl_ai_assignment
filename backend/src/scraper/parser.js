import axios from "axios";
import * as cheerio from "cheerio";
import fs from "fs";
import path from "path";

const PROCESSED_DATA_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "processed",
  "shl_assessments_clean.json"
);

export async function parseAssessmentDetails(rawAssessments) {
  console.log("🧹 Parsing assessment detail pages...");

  const finalData = [];

  for (const item of rawAssessments) {
    try {
      const { data: html } = await axios.get(item.url);
      const $ = cheerio.load(html);

      const description = $(".product-hero__description")
        .text()
        .replace(/\s+/g, " ")
        .trim();

      const details = {};

      $(".product-details__item").each((_, el) => {
        const key = $(el).find(".product-details__label").text().trim();
        const value = $(el).find(".product-details__value").text().trim();
        details[key] = value;
      });

      finalData.push({
        name: item.name,
        url: item.url,
        category: item.category,
        description,
        duration: details["Assessment length"] || null,
        remote_testing: details["Remote testing"] || null,
        adaptive: details["Adaptive"] || null,
        test_type: details["Test type"] || null,
      });

      console.log(`✔ Parsed: ${item.name}`);
    } catch (err) {
      console.error(`❌ Failed: ${item.name}`);
    }
  }

  fs.writeFileSync(PROCESSED_DATA_PATH, JSON.stringify(finalData, null, 2));
  console.log(`📁 Clean data saved to ${PROCESSED_DATA_PATH}`);

  return finalData;
}
