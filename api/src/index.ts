export interface Env {
  // Example binding: DB: D1Database
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);

    // Define patterns
    const helloPattern = new URLPattern({ pathname: "/api/hello" });
    const notePattern = new URLPattern({ pathname: "/api/notes/:id" });
    const notesListPattern = new URLPattern({ pathname: "/api/notes" });

    // Match routes
    if (helloPattern.test(url)) {
      return new Response(
        JSON.stringify({ message: "Hello from notes app!" }),
        {
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    if (notesListPattern.test(url) && request.method === "GET") {
      return new Response(JSON.stringify({ notes: [] }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    if (notesListPattern.test(url) && request.method === "POST") {
      const note = await request.json();
      return new Response(JSON.stringify({ id: "1", note }), {
        status: 201,
      });
    }

    const noteMatch = notePattern.exec(url);
    if (noteMatch && request.method === "GET") {
      const id = noteMatch.pathname.groups.id;
      return new Response(JSON.stringify({ id, title: "Sample Note" }));
    }

    return new Response("Not found", { status: 404 });
  },
};
