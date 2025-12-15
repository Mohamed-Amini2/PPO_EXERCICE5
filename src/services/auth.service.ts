import { usersRepo } from "../db/usersRepo";
import { generateId } from "../utils/ids";
import { hashPassword, verifyPassword } from "../utils/password";
import { User } from "../models/types";

export const authService = {
  async login(email: string, password: string): Promise<User | null> {
    const user = await usersRepo.findByEmail(email);
    if (!user) return null;
    if (!verifyPassword(password, user.passwordHash)) return null;
    return user;
  },

  async register(name: string, email: string, password: string): Promise<User | null> {
    const existing = await usersRepo.findByEmail(email);
    if (existing) return null;

    const users = await usersRepo.read();
    const newUser: User = {
      id: generateId(),
      name,
      email,
      passwordHash: hashPassword(password),
      isAdmin: false,
    };

    users.push(newUser);
    await usersRepo.write(users);
    return newUser;
  },
};
