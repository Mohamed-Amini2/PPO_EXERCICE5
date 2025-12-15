import { restaurantsRepo } from "../db/restaurantsRepo";
import { Restaurant } from "../models/types";
import { generateId } from "../utils/ids";

export const restaurantService = {
  async search(params: { q: string; cuisine: string; rating: number }): Promise<Restaurant[]> {
    const { q, cuisine, rating } = params;
    let list = await restaurantsRepo.read();

    if (q) {
      const low = q.toLowerCase();
      list = list.filter(r => r.name.toLowerCase().includes(low));
    }
    if (cuisine) list = list.filter(r => r.cuisine === cuisine);
    if (rating) list = list.filter(r => r.rating >= rating);

    return list;
  },

  async getById(id: string): Promise<Restaurant | undefined> {
    return restaurantsRepo.findById(id);
  },

  async getByIds(ids: string[]): Promise<Restaurant[]> {
    const unique = Array.from(new Set(ids));
    const all = await restaurantsRepo.read();
    return all.filter(r => unique.includes(r.id));
  },

  async create(data: Omit<Restaurant, "id">): Promise<void> {
    const restaurants = await restaurantsRepo.read();
    restaurants.push({ id: generateId(), ...data });
    await restaurantsRepo.write(restaurants);
  },

  async update(id: string, data: Omit<Restaurant, "id">): Promise<boolean> {
    const restaurants = await restaurantsRepo.read();
    const idx = restaurants.findIndex(r => r.id === id);
    if (idx < 0) return false;
    restaurants[idx] = { id, ...data };
    await restaurantsRepo.write(restaurants);
    return true;
  },

  async delete(id: string): Promise<boolean> {
    const restaurants = await restaurantsRepo.read();
    const next = restaurants.filter(r => r.id !== id);
    if (next.length === restaurants.length) return false;
    await restaurantsRepo.write(next);
    return true;
  },
};
