import type { Env } from "./env";
import { Router } from "./router";
import { notesRouter } from "./routes/notes";

export default {
  async fetch(request: Request, env: Env, _ctx: ExecutionContext) {
    const router = new Router("/api").use("/notes", notesRouter);
    return await router.fetch(request, env);
  },
};
