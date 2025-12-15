
import { Restaurant, User } from "../../models/types";
import { escapeHtml } from "../../utils/html";
import { layout } from "../layout";

export function renderComparePage(params: { restaurants: Restaurant[]; user?: User }): string {
  const { restaurants, user } = params;
  if (restaurants.length < 2) {
    return layout(
      'Compare',
      `<div class="text-center py-10 bg-white border border-dashed border-gray-300 rounded-xl shadow-md">
         <p class="text-gray-600 text-lg mb-4">You must select at least two restaurants to compare.</p>
         <a href="/" class="text-blue-600 hover:underline font-medium">Back to search</a>
       </div>`,
      user,
    );
  }
  const headers = restaurants.map(r => `<th class="px-6 py-4 border-b-2 border-gray-200 bg-gradient-to-r from-gray-50 to-white text-left text-sm font-semibold text-gray-900 uppercase tracking-wider">${escapeHtml(r.name)}</th>`).join('');
  const row = (label: string, values: (string | number)[]) => `<tr>
    <th class="px-6 py-4 border-b border-gray-200 bg-gray-50 text-left text-sm font-medium text-gray-700">${escapeHtml(label)}</th>
    ${values.map(v => `<td class="px-6 py-4 border-b border-gray-200 text-sm text-gray-900">${escapeHtml(v)}</td>`).join('')}
  </tr>`;
  const table = `<div class="overflow-x-auto rounded-xl border border-gray-200 shadow-xl">
    <table class="min-w-full divide-y divide-gray-200">
      <thead>
        <tr>
          <th class="px-6 py-4 border-b-2 border-gray-200 bg-gradient-to-r from-gray-50 to-white text-left text-sm font-semibold text-gray-900 uppercase tracking-wider"></th>
          ${headers}
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        ${row('Cuisine', restaurants.map(r => r.cuisine))}
        ${row('Rating', restaurants.map(r => r.rating))}
        ${row('Location', restaurants.map(r => r.location))}
        ${row('Description', restaurants.map(r => r.description))}
      </tbody>
    </table>
  </div>`;
  const orderBlock = user
    ? `<div class="mt-8 bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl shadow-xl p-6">
        <h3 class="text-2xl font-bold text-gray-800 mb-4 tracking-tight">Order from One of These</h3>
        <form method="POST" action="/order" class="space-y-4">
          ${restaurants
            .map(
              r => `<label class="flex items-center space-x-3 p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition duration-200 ease-in-out">
                    <input type="radio" name="restaurantId" value="${escapeHtml(r.id)}" required class="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500" />
                    <span class="text-gray-900 font-medium"><strong>${escapeHtml(r.name)}</strong> — ${escapeHtml(r.cuisine)} (★ ${escapeHtml(r.rating)})</span>
                  </label>`,
            )
            .join('')}
          <button type="submit" class="w-full bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition duration-200 ease-in-out">Place Order</button>
        </form>
      </div>`
    : '';
  const content = `<h2 class="text-3xl font-extrabold text-gray-900 mb-6 tracking-tight">Compare Restaurants</h2>
    ${table}
    ${orderBlock}
    <p class="mt-6 text-center"><a href="/" class="text-blue-600 hover:underline font-medium">&larr; Back to Search</a></p>`;
  return layout('Compare Restaurants', content, user);
}