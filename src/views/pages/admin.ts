
import { Restaurant, User } from "../../models/types";
import { escapeHtml } from "../../utils/html";
import { layout } from "../layout";

function badge(text: string, variant: "gray" | "indigo" | "green" | "red" = "gray"): string {
  const base = "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium";
  const styles: Record<typeof variant, string> = {
    gray: "bg-gray-100 text-gray-800",
    indigo: "bg-indigo-100 text-indigo-800",
    green: "bg-green-100 text-green-800",
    red: "bg-red-100 text-red-800",
  };
  return `<span class="${base} ${styles[variant]}">${escapeHtml(text)}</span>`;
}

function card(content: string): string {
  return `<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">${content}</div>`;
}

function pageHeader(title: string, subtitle: string, right?: string): string {
  return `
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-gray-900">${escapeHtml(title)}</h2>
        <p class="text-sm text-gray-600 mt-1">${escapeHtml(subtitle)}</p>
      </div>
      ${right ?? ""}
    </div>
  `;
}

export function renderAdminRestaurantList(params: { restaurants: Restaurant[]; user: User }): string {
  const { restaurants, user } = params;

  const topRight = `
    <a href="/admin/restaurants/new"
       class="inline-flex items-center justify-center rounded-lg bg-indigo-600 text-white px-4 py-2 text-sm font-semibold shadow-sm hover:bg-indigo-700">
      + Add Restaurant
    </a>
  `;

  const header = pageHeader(
    "Manage Restaurants",
    "Create, edit, and remove restaurants available in the system.",
    topRight,
  );

  const emptyState = `
    <div class="p-10 text-center">
      <div class="mx-auto w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mb-3">
        <span class="text-indigo-700 text-xl">🍽️</span>
      </div>
      <p class="text-gray-900 font-semibold">No restaurants yet</p>
      <p class="text-gray-600 text-sm mt-1">Add your first restaurant to start testing the app.</p>
      <a href="/admin/restaurants/new"
         class="inline-flex mt-4 items-center justify-center rounded-lg bg-indigo-600 text-white px-4 py-2 text-sm font-semibold hover:bg-indigo-700">
        + Add Restaurant
      </a>
    </div>
  `;

  const table = `
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-gray-700">
          <tr>
            <th class="px-4 py-3 text-left font-semibold">Name</th>
            <th class="px-4 py-3 text-left font-semibold">Cuisine</th>
            <th class="px-4 py-3 text-left font-semibold">Rating</th>
            <th class="px-4 py-3 text-left font-semibold">Location</th>
            <th class="px-4 py-3 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          ${restaurants
            .map((r, idx) => {
              const rowBg = idx % 2 === 0 ? "bg-white" : "bg-gray-50/40";
              const ratingVariant = r.rating >= 4.5 ? "green" : r.rating >= 4.0 ? "indigo" : "gray";
              return `
                <tr class="${rowBg} hover:bg-indigo-50/30">
                  <td class="px-4 py-3">
                    <div class="font-semibold text-gray-900">${escapeHtml(r.name)}</div>
                    <div class="text-xs text-gray-500 mt-0.5">ID: ${escapeHtml(r.id)}</div>
                  </td>
                  <td class="px-4 py-3">
                    ${badge(r.cuisine, "gray")}
                  </td>
                  <td class="px-4 py-3">
                    ${badge(String(r.rating), ratingVariant as any)}
                  </td>
                  <td class="px-4 py-3 text-gray-700">
                    ${escapeHtml(r.location)}
                  </td>
                  <td class="px-4 py-3">
                    <div class="flex justify-end gap-2">
                      <a href="/admin/restaurants/edit?id=${escapeHtml(r.id)}"
                         class="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-semibold text-gray-800 hover:bg-gray-50">
                        Edit
                      </a>

                      <form method="POST"
                            action="/admin/restaurants/delete?id=${escapeHtml(r.id)}"
                            onsubmit="return confirm('Delete this restaurant?')">
                        <button type="submit"
                                class="inline-flex items-center rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-100">
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  const content = `
    ${header}
    ${card(restaurants.length ? table : emptyState)}
    <div class="mt-5">
      <a href="/" class="text-sm font-semibold text-indigo-700 hover:underline">&larr; Back to search</a>
    </div>
  `;

  return layout("Admin - Restaurants", content, user);
}

export function renderRestaurantForm(params: { restaurant?: Restaurant; error?: string; user: User }): string {
  const { restaurant, error, user } = params;
  const isEdit = Boolean(restaurant);

  const action = isEdit
    ? `/admin/restaurants/edit?id=${escapeHtml(restaurant!.id)}`
    : "/admin/restaurants/new";

  const title = isEdit ? "Edit Restaurant" : "Add Restaurant";
  const subtitle = isEdit ? "Update restaurant details and save changes." : "Create a new restaurant entry.";

  const errorHtml = error
    ? `<div class="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800 mb-4">
         <div class="font-semibold">Fix this before continuing:</div>
         <div class="text-sm mt-1">${escapeHtml(error)}</div>
       </div>`
    : "";

  const header = pageHeader(title, subtitle, `
    <a href="/admin/restaurants"
       class="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50">
      &larr; Back
    </a>
  `);

  const form = `
    <form method="POST" action="${action}" class="p-6">
      ${errorHtml}

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="sm:col-span-2">
          <label class="block text-sm font-semibold text-gray-800 mb-1" for="name">Name</label>
          <input id="name" name="name" type="text" required
                 value="${escapeHtml(restaurant?.name ?? "")}"
                 class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500" />
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-800 mb-1" for="cuisine">Cuisine</label>
          <input id="cuisine" name="cuisine" type="text" required
                 value="${escapeHtml(restaurant?.cuisine ?? "")}"
                 class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500" />
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-800 mb-1" for="rating">Rating (1–5)</label>
          <input id="rating" name="rating" type="number" min="1" max="5" step="0.1" required
                 value="${escapeHtml(String(restaurant?.rating ?? 4.0))}"
                 class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500" />
        </div>

        <div class="sm:col-span-2">
          <label class="block text-sm font-semibold text-gray-800 mb-1" for="location">Location</label>
          <input id="location" name="location" type="text" required
                 value="${escapeHtml(restaurant?.location ?? "")}"
                 class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500" />
        </div>

        <div class="sm:col-span-2">
          <label class="block text-sm font-semibold text-gray-800 mb-1" for="description">Description</label>
          <textarea id="description" name="description" rows="5" required
                    class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500">${escapeHtml(
                      restaurant?.description ?? "",
                    )}</textarea>
        </div>
      </div>

      <div class="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div class="text-xs text-gray-500">
          ${isEdit ? `Editing ID: <span class="font-mono">${escapeHtml(restaurant!.id)}</span>` : "Fill all fields and save."}
        </div>

        <div class="flex gap-2">
          <a href="/admin/restaurants"
             class="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50">
            Cancel
          </a>
          <button type="submit"
                  class="inline-flex items-center rounded-lg bg-indigo-600 text-white px-5 py-2 text-sm font-semibold shadow-sm hover:bg-green-700">
            ${isEdit ? "Save changes" : "Create restaurant"}
          </button>
        </div>
      </div>
    </form>
  `;

  const content = `
    ${header}
    ${card(form)}
  `;

  return layout(title, content, user);
}

export function renderAdminUserList(params: { users: User[]; currentUser: User }): string {
  const { users, currentUser } = params;

  const header = pageHeader(
    "Manage Users",
    "View all registered users. You can delete non-admin accounts.",
    `<a href="/admin/restaurants"
        class="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50">
        &larr; Manage Restaurants
     </a>`,
  );

  const emptyState = `
    <div class="p-10 text-center">
      <div class="mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
        <span class="text-gray-700 text-xl">👤</span>
      </div>
      <p class="text-gray-900 font-semibold">No users found</p>
      <p class="text-gray-600 text-sm mt-1">Users will appear here after registration.</p>
    </div>
  `;

  const table = `
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-gray-700">
          <tr>
            <th class="px-4 py-3 text-left font-semibold">Name</th>
            <th class="px-4 py-3 text-left font-semibold">Email</th>
            <th class="px-4 py-3 text-left font-semibold">Role</th>
            <th class="px-4 py-3 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          ${users
            .map((u, idx) => {
              const rowBg = idx % 2 === 0 ? "bg-white" : "bg-gray-50/40";
              const roleBadge = u.isAdmin ? badge("Admin", "indigo") : badge("User", "gray");
              const canDelete = !u.isAdmin;

              return `
                <tr class="${rowBg} hover:bg-indigo-50/30">
                  <td class="px-4 py-3">
                    <div class="font-semibold text-gray-900">${escapeHtml(u.name)}</div>
                    <div class="text-xs text-gray-500 mt-0.5">ID: ${escapeHtml(u.id)}</div>
                  </td>
                  <td class="px-4 py-3 text-gray-700">${escapeHtml(u.email)}</td>
                  <td class="px-4 py-3">${roleBadge}</td>
                  <td class="px-4 py-3">
                    <div class="flex justify-end">
                      ${
                        canDelete
                          ? `<form method="POST"
                                   action="/admin/users/delete?id=${escapeHtml(u.id)}"
                                   onsubmit="return confirm('Delete user ${escapeHtml(u.name)}?')">
                               <button type="submit"
                                       class="inline-flex items-center rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-100">
                                 Delete
                               </button>
                             </form>`
                          : `<span class="text-xs text-gray-500">Cannot delete admin</span>`
                      }
                    </div>
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  const content = `
    ${header}
    ${card(users.length ? table : emptyState)}
  `;

  return layout("Admin - Users", content, currentUser);
}
