import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

const CATALOG_URL =
  "https://www.shl.com/solutions/products/product-catalog/";

const RAW_DATA_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "raw",
  "shl_raw_assessments.json"
);

export async function scrapeSHLCatalog() {
  console.log("🔍 Launching browser (FINAL SCRAPER)...");

  const browser = await puppeteer.launch({
    headless: false,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-blink-features=AutomationControlled",
    ],
  });

  const page = await browser.newPage();

  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
  );

  // 👉 Network response capture
  const allAssessments = [];

  page.on("response", async (response) => {
    try {
      const url = response.url();

      // SHL catalog API responses (XHR)
      if (url.includes("/api/") && response.request().resourceType() === "xhr") {
        const json = await response.json();

        // Defensive parsing
        if (Array.isArray(json?.results)) {
          json.results.forEach((item) => {
            if (
              item?.category &&
              !item.category.toLowerCase().includes("pre-packaged")
            ) {
              allAssessments.push({
                name: item.name || "",
                url: item.url || "",
                category: item.category || "",
                description: item.description || "",
                test_type: item.testType || "",
                duration: item.duration || "",
                remote_testing: item.remoteTesting || "",
                adaptive: item.adaptive || "",
              });
            }
          });
        }
      }
    } catch (e) {
      // silently ignore non-json responses
    }
  });

  await page.goto(CATALOG_URL, {
    waitUntil: "networkidle2",
    timeout: 0,
  });

  console.log("⏳ Waiting for network data...");
  await new Promise((r) => setTimeout(r, 15000));

  await browser.close();

  console.log(`✅ Collected ${allAssessments.length} assessments`);

  fs.writeFileSync(RAW_DATA_PATH, JSON.stringify(allAssessments, null, 2));
  console.log(`📁 Raw data saved → ${RAW_DATA_PATH}`);

  return allAssessments;
}
