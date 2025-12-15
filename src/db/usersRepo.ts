
import { JsonStore } from "./jsonStore";
import { User } from "../models/types";

const store = new JsonStore<User[]>("users.json", []);

export const usersRepo = {
  read: (): Promise<User[]> => store.read(),
  write: (items: User[]): Promise<void> => store.write(items),
  async findByEmail(email: string): Promise<User | undefined> {
    const users = await store.read();
    return users.find(u => u.email === email);
  },
  async findById(id: string): Promise<User | undefined> {
    const users = await store.read();
    return users.find(u => u.id === id);
  },
};