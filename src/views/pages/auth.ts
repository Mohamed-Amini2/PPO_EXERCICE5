
import { User } from "../../models/types";
import { escapeHtml } from "../../utils/html";
import { layout } from "../layout";

export function renderLoginPage(opts: { error?: string; user?: User } = {}): string {
  const { error, user } = opts;
  const errorHtml = error
    ? `<div class="bg-red-100 text-red-800 p-2 mb-2 rounded">${escapeHtml(error)}</div>`
    : '';
  const content = `<h2 class="text-xl font-semibold mb-4">Login</h2>
    ${errorHtml}
    <form method="POST" action="/login" class="space-y-3">
      <div>
        <label class="block mb-1" for="email">Email</label>
        <input id="email" name="email" type="email" required class="border rounded p-2 w-full" />
      </div>
      <div>
        <label class="block mb-1" for="password">Password</label>
        <input id="password" name="password" type="password" required class="border rounded p-2 w-full" />
      </div>
      <button type="submit" class="bg-indigo-600 text-white px-4 py-2 rounded">Login</button>
    </form>`;
  return layout('Login', content, user);
}

export function renderRegisterPage(opts: { error?: string; user?: User } = {}): string {
  const { error, user } = opts;
  const errorHtml = error
    ? `<div class="bg-red-100 text-red-800 p-2 mb-2 rounded">${escapeHtml(error)}</div>`
    : '';
  const content = `<h2 class="text-xl font-semibold mb-4">Register</h2>
    ${errorHtml}
    <form method="POST" action="/register" class="space-y-3">
      <div>
        <label class="block mb-1" for="name">Name</label>
        <input id="name" name="name" type="text" required class="border rounded p-2 w-full" />
      </div>
      <div>
        <label class="block mb-1" for="email">Email</label>
        <input id="email" name="email" type="email" required class="border rounded p-2 w-full" />
      </div>
      <div>
        <label class="block mb-1" for="password">Password</label>
        <input id="password" name="password" type="password" required class="border rounded p-2 w-full" />
      </div>
      <button type="submit" class="bg-green-600 text-white px-4 py-2 rounded">Register</button>
    </form>`;
  return layout('Register', content, user);
}