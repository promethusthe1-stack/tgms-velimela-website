import puppeteer from "puppeteer-core";

const chromePath =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const baseUrl = process.env.TARGET_URL ?? "http://localhost:3000";

const routes = [
  "/",
  "/about",
  "/academics",
  "/admissions",
  "/faculty",
  "/notices",
  "/notices/admission-notification-coming-year",
  "/notices/examination-schedule-guidance",
  "/notices/school-circulars-for-parents",
  "/notices/annual-day-celebration",
  "/events",
  "/events/parent-teacher-meeting",
  "/events/science-exhibition",
  "/events/annual-day-celebration-event",
  "/gallery",
  "/gallery/campus-and-learning-spaces",
  "/gallery/sports-and-physical-education",
  "/gallery/art-and-culture",
  "/gallery/science-and-innovation",
  "/gallery/classrooms-and-libraries",
  "/gallery/school-events",
  "/downloads",
  "/contact",
  "/privacy",
  "/terms",
  "/design-system",
  "/this-route-does-not-exist",
];

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu"],
});

const results = [];

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1281, height: 900, deviceScaleFactor: 1 });

  for (const route of routes) {
    const consoleErrors = [];
    const onConsole = (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    };
    page.on("console", onConsole);

    let response;
    try {
      response = await page.goto(`${baseUrl}${route}`, {
        waitUntil: "networkidle0",
      });
    } catch (error) {
      results.push({
        route,
        status: "LOAD FAILED",
        h1: 0,
        consoleErrors: [String(error)],
      });
      page.off("console", onConsole);
      continue;
    }

    const pageInfo = await page.evaluate(() => ({
      title: document.title,
      h1Count: document.querySelectorAll("h1").length,
      h1Text: document.querySelector("h1")?.textContent?.trim() ?? "",
      lang: document.documentElement.lang,
      hasSkipLink: Boolean(document.querySelector('a[href="#main-content"]')),
      horizontalOverflow:
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    }));

    const status = response?.status() ?? 0;
    const expectedStatus = route === "/this-route-does-not-exist" ? 404 : 200;
    // A 404 page legitimately triggers a "Failed to load resource" console
    // message for the missing document. That is expected noise, not an error.
    const unexpectedConsoleErrors = consoleErrors.filter(
      (message) =>
        !(expectedStatus === 404 && message.includes("404")),
    );
    const pass =
      status === expectedStatus &&
      pageInfo.h1Count === 1 &&
      pageInfo.lang === "en-IN" &&
      pageInfo.hasSkipLink &&
      !pageInfo.horizontalOverflow &&
      unexpectedConsoleErrors.length === 0;

    results.push({
      route,
      status,
      expectedStatus,
      title: pageInfo.title,
      h1Count: pageInfo.h1Count,
      h1Text: pageInfo.h1Text.slice(0, 60),
      overflow: pageInfo.horizontalOverflow,
      consoleErrors: unexpectedConsoleErrors,
      result: pass ? "PASS" : "FAIL",
    });

    page.off("console", onConsole);
  }

  console.table(results);

  const failed = results.filter((item) => item.result !== "PASS");
  if (failed.length > 0) {
    console.error("\nFailed routes:");
    console.error(JSON.stringify(failed, null, 2));
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
