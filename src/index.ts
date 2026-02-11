import { Edge } from "edge.js";
import index from "./index.html";
const edge = Edge.create();
edge.mount(new URL(process.cwd() + "/views", import.meta.url));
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
console.log(`Server running at ${server.url}`);
