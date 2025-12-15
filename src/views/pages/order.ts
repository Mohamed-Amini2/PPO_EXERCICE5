
import { User } from "../../models/types";
import { layout } from "../layout";
export function renderOrderSuccess(user?: User): string {
  const content = `<div class="text-center py-12 bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl shadow-xl">
      <h2 class="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Order Placed Successfully! </h2>
      <p class="text-gray-600 mb-6 text-lg">Your delicious meal will be delivered to you soon. Thank you for using our service!</p>
      <a href="/" class="inline-block bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition duration-200 ease-in-out">&larr; Back to Search</a>
    </div>`;
  return layout('Order Success', content, user);
}