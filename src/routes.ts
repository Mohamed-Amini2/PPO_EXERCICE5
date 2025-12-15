import { HttpRequest, HttpResponse } from "./types/http";
import { URL } from "url";
import { restaurantController } from "./controller/restaurant.controller.js";
import { orderController } from "./controller/order.controller.js";
import { authController } from "./controller/auth.controller.js";
import { adminController } from "./controller/admin.controller.js";

export async function handleRoutes(req: HttpRequest, res: HttpResponse): Promise<boolean> {
  const url = new URL(req.url || "/", `http://${String(req.headers.host || "localhost")}`);
  const pathname = url.pathname;
  const method = (req.method || "GET").toUpperCase();

  // Public
  if (pathname === "/" && method === "GET") return (await restaurantController.home(req, res, url), true);
  if (pathname.startsWith("/restaurant/") && method === "GET") {
    const id = decodeURIComponent(pathname.replace("/restaurant/", ""));
    await restaurantController.details(req, res, id);
    return true;
  }
  if (pathname === "/compare" && method === "GET") return (await restaurantController.compare(req, res, url), true);

  // Orders
  if (pathname === "/order" && method === "POST") return (await orderController.create(req, res, url), true);
  if (pathname === "/order/success" && method === "GET") return (await orderController.success(req, res), true);

  // Auth
  if (pathname === "/login" && method === "GET") return (await authController.loginGet(req, res), true);
  if (pathname === "/login" && method === "POST") return (await authController.loginPost(req, res), true);
  if (pathname === "/logout" && method === "GET") return (await authController.logout(req, res), true);
  if (pathname === "/register" && method === "GET") return (await authController.registerGet(req, res), true);
  if (pathname === "/register" && method === "POST") return (await authController.registerPost(req, res), true);

  // Admin
  if (pathname === "/admin/restaurants" && method === "GET") return (await adminController.restaurantsList(req, res), true);
  if (pathname === "/admin/restaurants/new" && method === "GET") return (await adminController.restaurantNewGet(req, res), true);
  if (pathname === "/admin/restaurants/new" && method === "POST") return (await adminController.restaurantNewPost(req, res), true);
  if (pathname === "/admin/restaurants/edit" && method === "GET") return (await adminController.restaurantEditGet(req, res, url), true);
  if (pathname === "/admin/restaurants/edit" && method === "POST") return (await adminController.restaurantEditPost(req, res, url), true);
  if (pathname === "/admin/restaurants/delete" && method === "POST") return (await adminController.restaurantDelete(req, res, url), true);

  if (pathname === "/admin/users" && method === "GET") return (await adminController.usersList(req, res), true);
  if (pathname === "/admin/users/delete" && method === "POST") return (await adminController.userDelete(req, res, url), true);

  // Not handled
  return false;
}
