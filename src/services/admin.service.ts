import { usersRepo } from "../db/usersRepo";

export const adminService = {
  async listUsers() {
    return usersRepo.read();
  },

  async deleteUser(id: string): Promise<"OK" | "NOT_FOUND" | "IS_ADMIN"> {
    const users = await usersRepo.read();
    const target = users.find(u => u.id === id);
    if (!target) return "NOT_FOUND";
    if (target.isAdmin) return "IS_ADMIN";

    await usersRepo.write(users.filter(u => u.id !== id));
    return "OK";
  },
};
