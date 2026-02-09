import { auth } from "../../../src/lib/auth";

export default defineEventHandler(async (event) => {
  try {
    // Create a proper Request object for Better Auth
    const query = getQuery(event);
    const method = getMethod(event);
    const url = getRequestURL(event);
    
    // Get request body for POST requests
    let body = undefined;
    if (method === 'POST') {
      body = await readBody(event);
    }

    // Create Request object
    const request = new Request(url, {
      method: method,
      headers: getHeaders(event) as HeadersInit,
      body: body ? JSON.stringify(body) : undefined,
    });

    // Handle with Better Auth
    const response = await auth.handler(request);
    
    // Set response headers
    if (response.headers) {
      response.headers.forEach((value: string, key: string) => {
        setHeader(event, key, value);
      });
    }
    
    // Return response
    const responseBody = await response.text();
    return responseBody;
    
  } catch (error) {
    console.error("Auth error:", error);
    setResponseStatus(event, 500);
    setHeader(event, 'content-type', 'application/json');
    return JSON.stringify({
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
});
