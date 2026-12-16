import { expect, test } from "@playwright/test";

const paths = ["", "/about", "/mission", "/product", "/how-it-works", "/plant-identification", "/plant-disease-identification", "/supported-crops", "/supported-languages", "/resources", "/resources/taking-a-useful-plant-photo", "/faq", "/contact", "/privacy", "/terms"];
for (const p of paths) {
  test(`renders /en${p}`, async ({ page }) => {
    const res = await page.goto(`/en${p}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
}
test("unknown page returns 404", async ({ request }) => { expect((await request.get("/en/nope")).status()).toBe(404); });
test("FAQ accordion toggles", async ({ page }) => {
  await page.goto("/en/faq");
  const b = page.getByRole("button", { name: "What does Fasal Dost do?" });
  await b.click(); await expect(b).toHaveAttribute("aria-expanded", "true");
});
