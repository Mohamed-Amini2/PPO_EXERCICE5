import { ordersRepo } from "../db/ordersRepo";
import { Order } from "../models/types";
import { generateId } from "../utils/ids";

export const orderService = {
  async create(userId: string, restaurantId: string): Promise<Order> {
    const orders = await ordersRepo.read();
    const order: Order = {
      id: generateId(),
      userId,
      restaurantId,
      timestamp: new Date().toISOString(),
    };
    orders.push(order);
    await ordersRepo.write(orders);
    return order;
  },
};
