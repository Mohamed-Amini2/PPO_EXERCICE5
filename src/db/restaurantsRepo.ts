
import { JsonStore } from "./jsonStore";
import { Restaurant } from "../models/types";

const store = new JsonStore<Restaurant[]>("restaurants.json", []);

export const restaurantsRepo = {
  read: (): Promise<Restaurant[]> => store.read(),

  write: (items: Restaurant[]): Promise<void> => store.write(items),

  async findById(id: string): Promise<Restaurant | undefined> {
    const items = await store.read();
    return items.find(r => r.id === id);
  },
};