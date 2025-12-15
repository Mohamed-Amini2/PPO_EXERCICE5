
import { Restaurant, User } from "../../models/types";
import { escapeHtml } from "../../utils/html";
import { layout } from "../layout";

export function renderRestaurantDetails(params: {
  restaurant: Restaurant;
  reviews: string[];
  user?: User;
}): string {
  const { restaurant, reviews, user } = params;
  const reviewsHtml = reviews.length
    ? `<div class="space-y-4">
         ${reviews.map(r => `<div class="bg-white border border-gray-200 rounded-xl shadow-md p-4 hover:shadow-lg transition duration-200 ease-in-out">
           <p class="text-gray-700 italic">${escapeHtml(r)}</p>
         </div>`).join('')}
       </div>`
    : '<p class="text-gray-600 text-center py-6 bg-white border border-dashed border-gray-300 rounded-xl shadow-sm">No reviews available yet. Be the first to review!</p>';
  const content = `<div class="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl shadow-xl p-8">
      <h2 class="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">${escapeHtml(restaurant.name)}</h2>
      <div class="text-sm space-x-3 mb-4">
        <span class="inline-block bg-indigo-100 text-indigo-800 font-medium px-3 py-1 rounded-full shadow-sm">${escapeHtml(restaurant.cuisine)}</span>
        <span class="inline-block bg-yellow-100 text-yellow-800 font-medium px-3 py-1 rounded-full shadow-sm">★ ${escapeHtml(restaurant.rating)}</span>
        <span class="inline-block bg-green-100 text-green-800 font-medium px-3 py-1 rounded-full shadow-sm">${escapeHtml(restaurant.location)}</span>
      </div>
      <p class="text-gray-600 mb-6 leading-relaxed">${escapeHtml(restaurant.description)}</p>
      <h3 class="text-2xl font-bold text-gray-800 mb-4">Reviews</h3>
      ${reviewsHtml}
    </div>
    <div class="mt-8 flex space-x-4">
      ${user
        ? `<form method="POST" action="/order?restaurantId=${escapeHtml(restaurant.id)}">
             <button type="submit" class="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition duration-200 ease-in-out">Order Now</button>
           </form>`
        : `<a href="/login" class="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition duration-200 ease-in-out">Login to Order</a>`}
      <a href="/" class="bg-gradient-to-r from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 text-gray-800 font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition duration-200 ease-in-out">Back to Search</a>
    </div>`;
  return layout(restaurant.name, content, user);
}