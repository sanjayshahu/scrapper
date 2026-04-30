import { Page } from "playwright";

export async function scrapeWalmart(page: Page, sku: string) {
  await page.goto(`https://www.walmart.com/ip/${sku}`);

  await page.waitForTimeout(3000);

  return {
    SKU: sku,
    Source: "Walmart",
    Title: await page.locator("h1").textContent(),
    Description: await page.locator("section").nth(2).textContent(),
    Price: await page.locator("[itemprop='price']").getAttribute("content"),
    Reviews: await page.locator("body").textContent()
  };
}