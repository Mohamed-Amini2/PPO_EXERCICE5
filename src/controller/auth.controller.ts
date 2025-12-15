import { HttpRequest, HttpResponse } from "../types/http";
import { parseForm } from "../utils/forms";
import { sendHtml, redirect } from "../utils/responses";
import { renderLoginPage, renderRegisterPage } from "../views";
import { authService } from "../services/auth.service";
import { sessionService } from "../services/session.service";

export const authController = {
  async loginGet(req: HttpRequest, res: HttpResponse) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    return sendHtml(res, 200, renderLoginPage({ user: currentUser }));
  },

  async loginPost(req: HttpRequest, res: HttpResponse) {
    const form = await parseForm(req);
    const email = form.email || "";
    const password = form.password || "";

    const user = await authService.login(email, password);
    if (!user) return sendHtml(res, 401, renderLoginPage({ error: "Invalid email or password" }));

    const sessionId = sessionService.create(user.id);
    res.setHeader("Set-Cookie", `sessionId=${sessionId}; HttpOnly; Path=/; Max-Age=86400`);
    return redirect(res, "/");
  },

  async logout(req: HttpRequest, res: HttpResponse) {
    const sid = sessionService.getSessionIdFromCookie(req.headers.cookie as any);
    if (sid) {
      sessionService.destroy(sid);
      res.setHeader("Set-Cookie", "sessionId=; HttpOnly; Path=/; Max-Age=0");
    }
    return redirect(res, "/");
  },

  async registerGet(req: HttpRequest, res: HttpResponse) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    return sendHtml(res, 200, renderRegisterPage({ user: currentUser }));
  },

  async registerPost(req: HttpRequest, res: HttpResponse) {
    const form = await parseForm(req);
    const name = form.name || "";
    const email = form.email || "";
    const password = form.password || "";

    if (!name || !email || !password) {
      return sendHtml(res, 400, renderRegisterPage({ error: "All fields are required" }));
    }

    const user = await authService.register(name, email, password);
    if (!user) return sendHtml(res, 409, renderRegisterPage({ error: "Email already used" }));

    const sessionId = sessionService.create(user.id);
    res.setHeader("Set-Cookie", `sessionId=${sessionId}; HttpOnly; Path=/; Max-Age=86400`);
    return redirect(res, "/");
  },
};
