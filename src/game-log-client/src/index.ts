import { serve } from "bun";
import index from "@/index.html";

const ORIGIN : string = process.env.API_ORIGIN ?? "http://localhost:5090"

const server = serve({
  routes: {
    "/api/*": async (req) => {
      const incoming = new URL(req.url);
      const target = new URL(incoming.pathname + incoming.search, ORIGIN);

      const headers = new Headers(req.headers);
      headers.delete("host");

      try {
        // TODO: It may be a good idea to log elapsed request time and status.
        return await fetch(target, {
          method: req.method,
          headers,
          body: req.body,
          redirect: "manual",
        });
      } catch (error) {
        console.error(`Proxy to ${target} failed:`, error);
        return Response.json({ error: "API unreachable" }, { status: 502 });
      }
    },
    // Serve index.html for all unmatched routes.
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
