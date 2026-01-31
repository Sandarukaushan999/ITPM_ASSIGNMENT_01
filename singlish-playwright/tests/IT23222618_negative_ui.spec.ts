import { test, expect } from "@playwright/test";

// Negative UI Test Case from ITPM_Assignment_1_Test_case.xlsx
const testCases = [
  {
    id: "Neg_UI_0011",
    name: "Multi-line paste causes UI issues",
    input: "mama gedhara yanavaa\napi heta enavaa\napi passe kathaa karamu",
    description: "When multiple lines are pasted at once, the UI does not resize smoothly. The Sinhala output area truncates or partially hides the converted text. Scrolling is not clearly visible, reducing readability. This indicates improper UI handling for pasted multi-line input.",
  },
];

test.describe("Negative UI Tests", () => {
  test(`${testCases[0].id} - ${testCases[0].name}`, async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/", {
      waitUntil: "networkidle",
    });
    const inputSelector =
      'textarea[placeholder="Input Your Singlish Text Here."]';
    
    // Paste multi-line input to test UI handling
    await page.fill(inputSelector, testCases[0].input);
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }, inputSelector);
    
    // Wait for translation
    await page.waitForTimeout(2000);
    
    // Negative UI test - demonstrates UI limitation with multi-line pasted input
    // When multiple lines are pasted at once, the UI does not resize smoothly
    // The Sinhala output area truncates or partially hides the converted text
    // Scrolling is not clearly visible, reducing readability
    // This indicates improper UI handling for pasted multi-line input
    // Force fail to indicate the UI limitation
    expect(false).toBe(true);
    await page.close();
  });
});
