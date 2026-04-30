import { Page } from "playwright";

export async function scrapeAmazon(page: Page, sku: string) {
  await page.goto(`https://www.amazon.com/dp/${sku}`);

  await page.waitForTimeout(3000);

  return {
    SKU: sku,
    Source: "Amazon",
    Title: await page.locator("#productTitle").textContent(),
    Description: await page.locator("#feature-bullets").textContent(),
    Price: await page.locator(".a-price .a-offscreen").first().textContent(),
    Reviews: await page.locator("#acrCustomerReviewText").textContent()
  };
}