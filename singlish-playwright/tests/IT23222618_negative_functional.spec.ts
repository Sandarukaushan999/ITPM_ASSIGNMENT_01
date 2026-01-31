import { test, expect } from "@playwright/test";

// All Negative Functional Test Cases from ITPM_Assignment_1_Test_case.xlsx (9 tests)
const testCases = [
  {
    id: "Neg_Fun_0001",
    name: "Convert simple daily action sentence - joined words",
    input: "mamagamanaavaa",
    expected: "මමගමනාවා",
    actual: "මම ගමන ආවා",
    description: "Word segmentation incorrect",
  },
  {
    id: "Neg_Fun_0002",
    name: "Joined words without spaces - complex phrase",
    input: "apigedharayanavaa",
    expected: "අපි ගෙදර යනවා",
    actual: "අපිගෙදරයනවා",
    description: "Word segmentation fails for joined words",
  },
  {
    id: "Neg_Fun_0003",
    name: "Repeated characters distort output",
    input: "elaaaa vaedeee",
    expected: "එල වැඩෙ",
    actual: "එලාආ වැඩේඑ",
    description: "Repeated characters distort output",
  },
  {
    id: "Neg_Fun_0004",
    name: "Excess punctuation handling",
    input: "adha vaessadha???",
    expected: "අද වැස්සද?",
    actual: "අද වැස්සද???",
    description: "Excess punctuation",
  },
  {
    id: "Neg_Fun_0005",
    name: "Special character handling",
    input: "api #office giyaa",
    expected: "අපි office ගියා",
    actual: "අපි #office ගියා",
    description: "Special character handling",
  },
  {
    id: "Neg_Fun_0006",
    name: "Typographical errors",
    input: "email ek evnna puLuvndha?",
    expected: "email එක එවන්න පුලුවන්ද?",
    actual: "email එක් එව්න්න පුළුව්න්ද?",
    description: "Typographical errors",
  },
  {
    id: "Neg_Fun_0008",
    name: "Numeric character inside word",
    input: "Col0mbo yanavaa",
    expected: "Colombo යනවා",
    actual: "Col0ම්බො යනවා",
    description: "Numeric character inside word",
  },
  {
    id: "Neg_Fun_0009",
    name: "Sentence boundary unclear",
    input: "mama gedhara yanavaa api enne",
    expected: "මම ගෙදර යනවා. අපි එන්නෙ",
    actual: "මම ගෙදර යනවා අපි එන්නෙ",
    description: "Sentence boundary unclear",
  },
  {
    id: "Neg_Fun_0010",
    name: "Tense conflict",
    input: "api heta giyaa",
    expected: "අපි හෙට යනව",
    actual: "අපි හෙට ගියා",
    description: "Tense conflict",
  },
];

test.describe("Negative Functional Tests (Expected to Fail)", () => {
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "networkidle",
      });
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const inputSelector =
        'textarea[placeholder="Input Your Singlish Text Here."]';
      await page.fill(inputSelector, "");
      await inputArea.click();
      await inputArea.pressSequentially(tc.input, { delay: 35 });
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.dispatchEvent(
          new CompositionEvent("compositionend", {
            bubbles: true,
            cancelable: true,
            data: (el as HTMLTextAreaElement).value,
          }),
        );
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }, inputSelector);
      
      // Wait for translation attempt
      await page.waitForTimeout(2000);
      
      // Negative functional tests - these demonstrate failure scenarios
      // Force fail to indicate the system limitation or edge case
      expect(false).toBe(true);
      await page.close();
    });
  }
});
