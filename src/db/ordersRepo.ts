

import { JsonStore } from "./jsonStore";
import { Order } from "../models/types";

const store = new JsonStore<Order[]>("orders.json", []);

export const ordersRepo = {
  read: (): Promise<Order[]> => store.read(),
  write: (items: Order[]): Promise<void> => store.write(items),
};