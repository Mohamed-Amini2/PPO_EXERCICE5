import { User } from "../models/types";
import { escapeHtml } from "../utils/html";

function renderErrors(errors: string[]): string {
  if (!errors.length) return "";

  return `
    <div class="mb-6 rounded-xl border border-red-200 bg-red-50 p-4">
      <div class="flex items-start gap-3">
        <div class="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 text-red-700">
          !
        </div>
        <div class="flex-1">
          <div class="font-semibold text-red-900">Please fix the following:</div>
          <ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-red-800">
            ${errors.map(e => `<li>${escapeHtml(e)}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderNav(user?: User): string {
  const baseLink =
    "rounded-lg px-3 py-2 text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 transition";

  const buttonLink =
    "inline-flex items-center rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:bg-white/20 transition";

  if (!user) {
    return `
      <a class="${baseLink}" href="/login">Login</a>
      <a class="${buttonLink}" href="/register">Register</a>
    `;
  }

  const adminLinks = user.isAdmin
    ? `
      <div class="hidden sm:flex items-center gap-2">
        <a class="${baseLink}" href="/admin/restaurants">Admin: Restaurants</a>
        <a class="${baseLink}" href="/admin/users">Admin: Users</a>
      </div>
    `
    : "";

  return `
    <div class="hidden sm:flex items-center gap-2">
      <span class="text-sm text-white/85">
        Welcome, <span class="font-semibold text-white">${escapeHtml(user.name)}</span>
      </span>
      ${adminLinks}
    </div>

    <a class="${buttonLink}" href="/logout">Logout</a>
  `;
}

/**
 * Render the root HTML document.
 */
export function layout(
  title: string,
  content: string,
  user?: User,
  errors: string[] = [],
): string {
  const errorHtml = renderErrors(errors);
  const navHtml = renderNav(user);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="min-h-screen bg-gray-50 text-gray-900">
  <a href="#content" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow">
    Skip to content
  </a>

  <header class="sticky top-0 z-40 border-b border-indigo-900/20 bg-gradient-to-r from-indigo-700 to-indigo-900">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
      <div class="flex items-center gap-3">
        <a href="/" class="text-xl font-extrabold tracking-tight text-white hover:text-white/90 transition">
          Restaurant Finder
        </a>
      </div>

      <nav class="flex items-center gap-2">
        ${navHtml}
      </nav>
    </div>
  </header>

  <main id="content" class="mx-auto w-full max-w-6xl px-4 py-8">
    ${errorHtml}

    <div class="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      ${content}
    </div>

    <footer class="mt-8 text-center text-xs text-gray-500">
      <p>
         ${new Date().getFullYear()} Made By : Mohamed Amini
      </p>
    </footer>
  </main>
</body>
</html>`;
}
