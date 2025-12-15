import { User } from "../models/types";
import { usersRepo } from "../db/usersRepo";
import { parseCookies } from "../utils/cookies";
import { generateId } from "../utils/ids";

const sessions: Record<string, string> = {};

export const sessionService = {
  create(userId: string): string {
    const sessionId = generateId();
    sessions[sessionId] = userId;
    return sessionId;
  },

  destroy(sessionId: string): void {
    delete sessions[sessionId];
  },

  getSessionIdFromCookie(cookieHeader?: string): string | undefined {
    const cookies = parseCookies(cookieHeader);
    return cookies["sessionId"];
  },

  async getCurrentUser(cookieHeader?: string): Promise<User | undefined> {
    const sessionId = this.getSessionIdFromCookie(cookieHeader);
    if (!sessionId) return undefined;

    const userId = sessions[sessionId];
    if (!userId) return undefined;

    return usersRepo.findById(userId);
  },
};
