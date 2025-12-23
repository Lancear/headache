import type { Env } from "./env";

export type Handler = (
  request: Request,
  env: Env,
  match: URLPatternResult
) => Promise<Response>;

export interface Route {
  method: "get" | "post" | "patch" | "put" | "delete" | "use";
  pathname: string;
  handler: Handler;
}

export class JsonResponse extends Response {
  public constructor(body: unknown, initOptions?: ResponseInit) {
    const headers = new Headers(initOptions?.headers);
    headers.append("Content-Type", "application/json");
    super(JSON.stringify(body), { ...initOptions, headers });
  }
}

export class Router {
  public readonly routes: Route[];

  public constructor(private basePathname: string = "") {
    this.routes = [];
  }

  public get(pathname: string, handler: Handler) {
    this.routes.push({
      method: "get",
      pathname,
      handler,
    });

    return this;
  }

  public post(pathname: string, handler: Handler) {
    this.routes.push({
      method: "post",
      pathname,
      handler,
    });

    return this;
  }

  public patch(pathname: string, handler: Handler) {
    this.routes.push({
      method: "patch",
      pathname,
      handler,
    });

    return this;
  }

  public put(pathname: string, handler: Handler) {
    this.routes.push({
      method: "put",
      pathname,
      handler,
    });

    return this;
  }

  public delete(pathname: string, handler: Handler) {
    this.routes.push({
      method: "delete",
      pathname,
      handler,
    });

    return this;
  }

  public use(pathname: string, router: Router) {
    this.routes.push({
      method: "use",
      pathname,
      handler: (req, env) => {
        router.setBasePathname(`${this.basePathname}${pathname}`);
        return router.fetch(req, env);
      },
    });

    return this;
  }

  public async fetch(request: Request, env: Env) {
    const basePattern = new URLPattern({ pathname: `${this.basePathname}*` });

    if (!basePattern.test(request.url)) {
      return new JsonResponse(
        { error: { message: "Not found - base pattern" } },
        { status: 404 }
      );
    }

    for (const route of this.routes) {
      if (
        route.method !== "use" &&
        route.method !== request.method.toLowerCase()
      ) {
        continue;
      }

      const routePattern = this.urlPatternForPathname(route.pathname);
      const match = routePattern.exec(request.url);
      if (!match) continue;

      return route.handler(request, env, match);
    }

    return new JsonResponse(
      { error: { message: "Not found" } },
      { status: 404 }
    );
  }

  private setBasePathname(basePathname: string) {
    this.basePathname = basePathname;
  }

  private urlPatternForPathname(pathname: string) {
    return new URLPattern({
      pathname: `${this.basePathname}${pathname}`,
    });
  }
}
