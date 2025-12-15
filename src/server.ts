import http from "http";
import { handleRoutes } from "./routes";
import { HttpRequest, HttpResponse } from "./types/http";
import { sendHtml } from "./utils/responses";

export const server = http.createServer(async (req: any, res: any) => {
  const request = req as HttpRequest;
  const response = res as HttpResponse;

  try {
    const handled = await handleRoutes(request, response);
    if (!handled) sendHtml(response, 404, "<h1>Page not found</h1>");
  } catch (e) {
    console.error(e);
    sendHtml(response, 500, "<h1>Internal Server Error</h1>");
  }
});

if (require.main === module) {
  const port = Number(process.env.PORT || "3000");
  server.listen(port, () => console.log(`Server listening on http://localhost:${port}`));
}

export default server;
