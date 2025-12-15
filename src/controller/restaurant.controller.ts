import { HttpRequest, HttpResponse } from "../types/http";
import { sendHtml } from "../utils/responses";
import { restaurantService } from "../services/restaurant.service";
import { sessionService } from "../services/session.service";
import { renderHomePage, renderRestaurantDetails, renderComparePage } from "../views";

export const restaurantController = {
  async home(req: HttpRequest, res: HttpResponse, url: URL) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);

    const q = url.searchParams.get("q") || "";
    const cuisine = url.searchParams.get("cuisine") || "";
    const ratingStr = url.searchParams.get("rating") || "";
    const rating = ratingStr ? Number(ratingStr) : 0;

    const restaurants = await restaurantService.search({ q, cuisine, rating });

    return sendHtml(
      res,
      200,
      renderHomePage({ query: q, cuisine, rating: ratingStr, results: restaurants, user: currentUser }),
    );
  },

  async details(req: HttpRequest, res: HttpResponse, restaurantId: string) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);

    const restaurant = await restaurantService.getById(restaurantId);
    if (!restaurant) return sendHtml(res, 404, "<h1>Restaurant not found</h1>");

    const reviews = [
      "Great atmosphere and friendly staff!",
      "Delicious food at reasonable prices.",
      "Would definitely visit again.",
    ];

    return sendHtml(res, 200, renderRestaurantDetails({ restaurant, reviews, user: currentUser }));
  },

  async compare(req: HttpRequest, res: HttpResponse, url: URL) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);

    const ids = url.searchParams.getAll("ids");
    const selected = await restaurantService.getByIds(ids);

    return sendHtml(res, 200, renderComparePage({ restaurants: selected, user: currentUser }));
  },
};
