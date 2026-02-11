import { Edge } from "edge.js";
import index from "./index.html";
import { $ } from "bun";
import { chromium } from "playwright";
import path from "node:path";
const edge = Edge.create();
const mountPath = path.join(process.cwd(), "views");
edge.mount(mountPath);
const server = Bun.serve({
  routes: {
    "/": index,
    "/home": async () => {
      const html = await edge.render("home", { username: "Fesak" });

      return new Response(html, {
        headers: {
          "Content-Type": "text/html",
        },
      });
    },
  },
});

let browser = null;
try {
  browser = await chromium.launch({
    headless: false,
  });
} catch {
  await $`bunx playwright install chromium`;
  browser = await chromium.launch({
    headless: false,
  });
} finally {
  const contex = await browser.newContext();
  const page = await contex.newPage();
  page.goto(server.url.href);
  page.on("close", () => {
    browser.close();
  });
  browser?.addListener("disconnected", (browser) => {
    console.log("browser was closed");
    server.stop(true);
    server.unref();
    process.exit();
  });
}

console.log(`Server running at ${server.url}`);
