import { createFileRoute } from "@tanstack/react-router";
import { auth } from "../../lib/auth";

export const Route = createFileRoute("/api/auth")({
  async loader({ request }) {
    try {
      // Forward to Better Auth handler
      return await auth.handler(request);
    } catch (error) {
      return new Response(
        JSON.stringify({ 
          error: 'Internal server error',
          message: error instanceof Error ? error.message : 'Unknown error'
        }),
        { status: 500, headers: { 'content-type': 'application/json' } }
      );
    }
  },
});
