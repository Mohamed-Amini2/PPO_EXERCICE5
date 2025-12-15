import { HttpRequest, HttpResponse } from "../types/http";
import { parseForm } from "../utils/forms";
import { sendHtml, redirect } from "../utils/responses";
import { sessionService } from "../services/session.service";
import { restaurantService } from "../services/restaurant.service";
import { orderService } from "../services/order.service";
import { renderOrderSuccess } from "../views";

export const orderController = {
  async create(req: HttpRequest, res: HttpResponse, url: URL) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    if (!currentUser) return redirect(res, "/login");

    const form = await parseForm(req);
    const restaurantId = url.searchParams.get("restaurantId") || form["restaurantId"];
    if (!restaurantId) return sendHtml(res, 400, "<p>Missing restaurantId</p>");

    const restaurant = await restaurantService.getById(restaurantId);
    if (!restaurant) return sendHtml(res, 404, "<p>Restaurant not found</p>");

    await orderService.create(currentUser.id, restaurantId);
    return redirect(res, "/order/success");
  },

  async success(req: HttpRequest, res: HttpResponse) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    return sendHtml(res, 200, renderOrderSuccess(currentUser));
  },
};
