import fs from "fs";
import { chromium } from "playwright";
import { createObjectCsvWriter } from "csv-writer";
import { scrapeAmazon } from "./amazon";
import { scrapeWalmart } from "./walmart";
import { logError } from "./utils";

export async function runScraper() {
  const browser = await chromium.launch({
    headless: false,
    slowMo: 100
  });

  const page = await browser.newPage();

  const raw = fs.readFileSync("../skus.json", "utf8");
  const data = JSON.parse(raw);

  const results = [];

  for (const item of data.skus) {
    try {
      let product;

      if (item.Type === "Amazon") {
        product = await scrapeAmazon(page, item.SKU);
      } else {
        product = await scrapeWalmart(page, item.SKU);
      }

      results.push(product);

    } catch (error) {
      logError(`Failed ${item.SKU}`);
    }
  }

  const csvWriter = createObjectCsvWriter({
    path: "../product_data.csv",
    header: [
      { id: "SKU", title: "SKU" },
      { id: "Source", title: "Source" },
      { id: "Title", title: "Title" },
      { id: "Description", title: "Description" },
      { id: "Price", title: "Price" },
      { id: "Reviews", title: "Number of Reviews and rating" }
    ]
  });

  await csvWriter.writeRecords(results);

  await browser.close();

  return results;
}