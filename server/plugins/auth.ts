import { auth } from "../../src/lib/auth";

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("request", async (event) => {
    const url = event.node.req.url;
    
    if (url?.startsWith("/api/auth")) {
      try {
        // Create a proper Request object for Better Auth
        const request = new Request(
          new URL(url, `http://${event.node.req.headers.host || 'localhost:3000'}`),
          {
            method: event.node.req.method,
            headers: event.node.req.headers as HeadersInit,
            // @ts-ignore - Nitro request body handling
            body: event.node.req.body,
          }
        );

        // Handle the request with Better Auth
        const response = await auth.handler(request);
        
        // Set response status
        event.node.res.statusCode = response.status || 200;
        
        // Copy headers
        response.headers.forEach((value: string, key: string) => {
          event.node.res.setHeader(key, value);
        });
        
        // Send response body
        const responseBody = await response.text();
        event.node.res.end(responseBody);
        
        return;
      } catch (error) {
        console.error("Auth error:", error);
        event.node.res.statusCode = 500;
        event.node.res.setHeader("Content-Type", "application/json");
        event.node.res.end(JSON.stringify({
          error: "Internal server error",
          message: error instanceof Error ? error.message : "Unknown error"
        }));
        return;
      }
    }
  });
});
