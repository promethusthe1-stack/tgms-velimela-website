import puppeteer from "puppeteer-core";

const chromePath =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const baseUrl = process.env.TARGET_URL ?? "http://localhost:3000";
const paths = (process.env.PATHS ?? "/")
  .split(",")
  .map((path) => path.trim())
  .filter(Boolean);

const widths = (process.env.WIDTHS ?? "390,768,1024,1281")
  .split(",")
  .map(Number);

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu"],
});

let failures = 0;

try {
  const page = await browser.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") {
      failures += 1;
      console.log(
        JSON.stringify({
          type: "console-error",
          url: page.url(),
          text: message.text(),
        }),
      );
    }
  });

  for (const path of paths) {
    for (const width of widths) {
      await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
      await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle0" });

      const result = await page.evaluate(() => {
        const viewportWidth = document.documentElement.clientWidth;
        const docWidth = document.documentElement.scrollWidth;
        const bodyWidth = document.body.scrollWidth;
        const offenders = [];

        for (const element of document.querySelectorAll("body *")) {
          const rect = element.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (rect.right > viewportWidth + 1 || rect.left < -1) {
            let parent = element.parentElement;
            let clipped = false;
            while (parent) {
              const parentStyle = getComputedStyle(parent);
              if (
                parentStyle.overflowX === "hidden" ||
                parentStyle.overflowX === "clip" ||
                parentStyle.overflowX === "auto" ||
                parentStyle.overflowX === "scroll"
              ) {
                clipped = true;
                break;
              }
              parent = parent.parentElement;
            }
            if (!clipped) {
              offenders.push({
                tag: element.tagName.toLowerCase(),
                className:
                  typeof element.className === "string"
                    ? element.className.slice(0, 160)
                    : "",
                left: Math.round(rect.left),
                right: Math.round(rect.right),
                width: Math.round(rect.width),
                text: (element.textContent ?? "").trim().slice(0, 70),
              });
            }
          }
        }

        return {
          viewportWidth,
          docWidth,
          bodyWidth,
          offenders: offenders.slice(0, 15),
        };
      });

      const overflow = result.docWidth > result.viewportWidth;
      if (overflow) failures += 1;

      console.log(
        JSON.stringify({
          path,
          width,
          viewportWidth: result.viewportWidth,
          docWidth: result.docWidth,
          bodyWidth: result.bodyWidth,
          overflow,
          offenders: result.offenders,
        }),
      );

      if (path === "/" && width === 390) {
        await page.screenshot({
          path: "docs/preview-mobile.png",
          fullPage: true,
        });
      }

      if (path === "/" && width === 1281) {
        await page.screenshot({
          path: "docs/preview-desktop.png",
          fullPage: true,
        });
      }
    }
  }
} finally {
  await browser.close();
}

if (failures > 0) {
  process.exitCode = 1;
}
