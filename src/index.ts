import { Edge } from "edge.js";
import index from "./index.html";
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
// console.log(`Server running at ${server.url}`);
