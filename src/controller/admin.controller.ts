import { HttpRequest, HttpResponse } from "../types/http";
import { parseForm } from "../utils/forms";
import { sendHtml, redirect } from "../utils/responses";
import { sessionService } from "../services/session.service";
import { restaurantService } from "../services/restaurant.service";
import { adminService } from "../services/admin.service";
import {
  renderAdminRestaurantList,
  renderRestaurantForm,
  renderAdminUserList,
} from "../views";
import { Restaurant } from "../models/types";

function isAdmin(user: any): boolean {
  return Boolean(user?.isAdmin);
}

export const adminController = {
  async restaurantsList(req: HttpRequest, res: HttpResponse) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    if (!isAdmin(currentUser)) return sendHtml(res, 403, "<h1>Forbidden</h1>");

    const restaurants = await restaurantService.search({ q: "", cuisine: "", rating: 0 });
    return sendHtml(res, 200, renderAdminRestaurantList({ restaurants, user: currentUser! }));
  },

  async restaurantNewGet(req: HttpRequest, res: HttpResponse) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    if (!isAdmin(currentUser)) return sendHtml(res, 403, "<h1>Forbidden</h1>");
    return sendHtml(res, 200, renderRestaurantForm({ user: currentUser! }));
  },

  async restaurantNewPost(req: HttpRequest, res: HttpResponse) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    if (!isAdmin(currentUser)) return sendHtml(res, 403, "<h1>Forbidden</h1>");

    const form = await parseForm(req);
    const { name, cuisine, rating, description, location } = form;
    if (!name || !cuisine || !rating || !description || !location) {
      return sendHtml(res, 400, renderRestaurantForm({ error: "All fields are required", user: currentUser! }));
    }

    await restaurantService.create({
      name,
      cuisine,
      rating: Number(rating),
      description,
      location,
    });

    return redirect(res, "/admin/restaurants");
  },

  async restaurantEditGet(req: HttpRequest, res: HttpResponse, url: URL) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    if (!isAdmin(currentUser)) return sendHtml(res, 403, "<h1>Forbidden</h1>");

    const id = url.searchParams.get("id");
    if (!id) return sendHtml(res, 400, "<p>Missing id</p>");

    const restaurant = await restaurantService.getById(id);
    if (!restaurant) return sendHtml(res, 404, "<p>Restaurant not found</p>");

    return sendHtml(res, 200, renderRestaurantForm({ restaurant, user: currentUser! }));
  },

  async restaurantEditPost(req: HttpRequest, res: HttpResponse, url: URL) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    if (!isAdmin(currentUser)) return sendHtml(res, 403, "<h1>Forbidden</h1>");

    const id = url.searchParams.get("id");
    if (!id) return sendHtml(res, 400, "<p>Missing id</p>");

    const form = await parseForm(req);
    const { name, cuisine, rating, description, location } = form;
    if (!name || !cuisine || !rating || !description || !location) {
      const restaurant = await restaurantService.getById(id);
      return sendHtml(res, 400, renderRestaurantForm({ restaurant: restaurant!, error: "All fields are required", user: currentUser! }));
    }

    const ok = await restaurantService.update(id, {
      name,
      cuisine,
      rating: Number(rating),
      description,
      location,
    });

    if (!ok) return sendHtml(res, 404, "<p>Restaurant not found</p>");
    return redirect(res, "/admin/restaurants");
  },

  async restaurantDelete(req: HttpRequest, res: HttpResponse, url: URL) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    if (!isAdmin(currentUser)) return sendHtml(res, 403, "<h1>Forbidden</h1>");

    const id = url.searchParams.get("id");
    if (!id) return sendHtml(res, 400, "<p>Missing id</p>");

    const ok = await restaurantService.delete(id);
    if (!ok) return sendHtml(res, 404, "<p>Restaurant not found</p>");

    return redirect(res, "/admin/restaurants");
  },

  async usersList(req: HttpRequest, res: HttpResponse) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    if (!isAdmin(currentUser)) return sendHtml(res, 403, "<h1>Forbidden</h1>");

    const users = await adminService.listUsers();
    return sendHtml(res, 200, renderAdminUserList({ users, currentUser: currentUser! }));
  },

  async userDelete(req: HttpRequest, res: HttpResponse, url: URL) {
    const currentUser = await sessionService.getCurrentUser(req.headers.cookie as any);
    if (!isAdmin(currentUser)) return sendHtml(res, 403, "<h1>Forbidden</h1>");

    const id = url.searchParams.get("id");
    if (!id) return sendHtml(res, 400, "<p>Missing id</p>");

    const result = await adminService.deleteUser(id);
    if (result === "NOT_FOUND") return sendHtml(res, 404, "<p>User not found</p>");
    if (result === "IS_ADMIN") return sendHtml(res, 403, "<p>Cannot delete an admin user</p>");

    return redirect(res, "/admin/users");
  },
};
