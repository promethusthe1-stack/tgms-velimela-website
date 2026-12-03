import puppeteer from "puppeteer-core";

const chromePath =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const url = process.env.TARGET_URL ?? "http://localhost:3000/";

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu"],
});

const results = [];

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle0" });

  const menuButton = await page.$('button[aria-label="Open navigation menu"]');
  if (!menuButton) throw new Error("Mobile menu trigger not found.");
  await menuButton.click();
  await page.waitForSelector('[role="dialog"]', { visible: true });
  results.push({
    check: "Mobile navigation opens",
    status: "PASS",
    detail: await page.$eval('[role="dialog"]', (element) => ({
      label: element.getAttribute("aria-labelledby"),
      text: element.textContent?.trim().slice(0, 60),
    })),
  });

  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector('[role="dialog"]'));
  results.push({
    check: "Mobile navigation closes with Escape",
    status: "PASS",
  });

  const increaseButton = await page.$('button[aria-label="Large text size (A+)"]');
  if (!increaseButton) throw new Error("Text-size control not found.");
  await increaseButton.click();
  const rootFontSize = await page.evaluate(
    () => document.documentElement.style.fontSize,
  );
  results.push({
    check: "Text-size control updates the root font size",
    status: rootFontSize === "112.5%" ? "PASS" : "FAIL",
    detail: rootFontSize,
  });
  await page.click('button[aria-label="Default text size (A)"]');

  const pauseButton = await page.$('button[aria-label="Pause updates ticker"]');
  if (!pauseButton) throw new Error("Ticker pause control not found.");
  await pauseButton.click();
  const tickerState = await page.$eval(".ticker-track", (element) => {
    return getComputedStyle(element).animationPlayState;
  });
  results.push({
    check: "Notice ticker can be paused",
    status: tickerState === "paused" ? "PASS" : "FAIL",
    detail: tickerState,
  });

  const skipLink = await page.$('a[href="#main-content"]');
  await skipLink?.focus();
  const skipLinkTransform = await page.$eval(
    'a[href="#main-content"]',
    (element) => getComputedStyle(element).transform,
  );
  results.push({
    check: "Skip link receives a visible focus state",
    status:
      skipLinkTransform !== "none" && skipLinkTransform !== "matrix(1, 0, 0, 1, 0, 0)"
        ? "PASS"
        : "FAIL",
    detail: skipLinkTransform,
  });

  await page.close();
} finally {
  await browser.close();
}

console.table(results);
if (results.some((result) => result.status !== "PASS")) {
  process.exitCode = 1;
}
