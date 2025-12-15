import { Restaurant, User } from "../../models/types";
import { escapeHtml } from "../../utils/html";
import { layout } from "../layout";

export function renderHomePage(params: {
  query: string;
  cuisine: string;
  rating: string;
  results: Restaurant[];
  user?: User;
}): string {
  const { query, cuisine, rating, results, user } = params;

  const cuisines = Array.from(new Set(results.map(r => r.cuisine))).sort();
  const ratings = [5, 4, 3, 2, 1];

  const searchForm = `
  <form method="GET" action="/" class="mb-8 p-6 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl shadow-xl">
    <div class="flex flex-col md:flex-row md:items-end md:space-x-4 space-y-4 md:space-y-0">

      <div class="flex-1 min-w-0">
        <label class="block text-sm font-medium text-gray-700 mb-1" for="q">Search Term</label>
        <input id="q" name="q" type="text" value="${escapeHtml(query)}"
               class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition duration-200 ease-in-out shadow-sm"
               placeholder="The Name of the restaurant you want" />
      </div>

      <div class="w-full md:w-auto">
        <label class="block text-sm font-medium text-gray-700 mb-1" for="cuisine">Cuisine</label>
        <select id="cuisine" name="cuisine"
                class="w-full border border-gray-300 rounded-lg p-3 bg-white focus:ring-2 focus:ring-blue-400 focus:border-blue-500 appearance-none pr-8 transition duration-200 ease-in-out shadow-sm">
          <option value="">All Cuisines</option>
          ${cuisines
            .map(
              c =>
                `<option ${c === cuisine ? "selected" : ""} value="${escapeHtml(c)}">${escapeHtml(c)}</option>`,
            )
            .join("")}
        </select>
      </div>

      <div class="w-full md:w-auto">
        <label class="block text-sm font-medium text-gray-700 mb-1" for="rating">Min Rating</label>
        <select id="rating" name="rating"
                class="w-full border border-gray-300 rounded-lg p-3 bg-white focus:ring-2 focus:ring-blue-400 focus:border-blue-500 appearance-none pr-8 transition duration-200 ease-in-out shadow-sm">
          <option value="">Any Rating</option>
          ${ratings
            .map(r => `<option ${String(r) === rating ? "selected" : ""} value="${r}">${r}.0 +</option>`)
            .join("")}
        </select>
      </div>

      <div class="w-full md:w-auto">
        <button type="submit"
                class="w-full md:w-auto mt-4 md:mt-0 bg-indigo-600 text-white font-semibold px-6 py-3 rounded-lg transition duration-200 ease-in-out shadow-md hover:shadow-lg hover:bg-indigo-700">
          Search
        </button>
      </div>
    </div>
  </form>`;

  let resultsHtml = "";

  if (results.length === 0) {
    resultsHtml = `
      <div class="text-center py-12 border border-dashed border-gray-300 rounded-xl bg-white shadow-md">
        <p class="text-gray-500 text-lg font-medium">
          No restaurants found. Try broadening your search or adjusting the filters.
        </p>
      </div>
    `;
  } else {
    resultsHtml = `
      <form method="GET" action="/compare" onsubmit="return validateCompare()">

        <div class="grid gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
          ${results
            .map(r => {
              const safeId = escapeHtml(r.id);

              return `
                <div class="relative">
                  <!-- Hidden checkbox drives the card state -->
                  <input
                    type="checkbox"
                    id="pick-${safeId}"
                    name="ids"
                    value="${safeId}"
                    class="peer sr-only"
                  />

                  <!-- Whole card clickable -->
                  <label
                    for="pick-${safeId}"
                    class="
                      block cursor-pointer select-none rounded-xl border border-gray-200
                      bg-gradient-to-br from-white to-gray-50 p-5 shadow-md
                      transition duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02]
                      peer-checked:border-indigo-500 peer-checked:bg-indigo-50
                      peer-checked:ring-2 peer-checked:ring-indigo-400
                    "
                  >
                    <!-- Selected badge (no square icon) -->
                    <span class="hidden peer-checked:inline-flex absolute right-4 top-4 items-center rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white shadow">
                      Selected
                    </span>

                    <div class="flex items-start">
                      <div class="flex-1">
                        <h3 class="text-xl font-bold mb-1 text-gray-900">
                          <a href="/restaurant/${safeId}"
                             class="hover:text-indigo-700 transition"
                             onclick="event.stopPropagation()">
                            ${escapeHtml(r.name)}
                          </a>
                        </h3>

                        <div class="text-sm space-x-2 mb-2">
                          <span class="inline-block bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">
                            ${escapeHtml(r.cuisine)}
                          </span>
                          <span class="inline-block bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">
                            ★ ${escapeHtml(r.rating)}
                          </span>
                        </div>

                        <p class="text-sm text-gray-600 italic">
                          ${escapeHtml(r.description)}
                        </p>
                      </div>
                    </div>
                  </label>
                </div>
              `;
            })
            .join("")}
        </div>

        <!-- Sticky compare bar centered -->
        <div class="mt-8 pt-4 border-t border-gray-200 sticky bottom-0 bg-white/95 backdrop-blur-md z-10 p-4 -mx-4 -mb-4 rounded-b-xl shadow-lg flex justify-center">
          <button
            type="submit"
            id="compare-button"
            disabled
            class="text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition duration-200 ease-in-out disabled:opacity-50"
          >
            Compare Selected (<span id="selected-count">0</span>)
          </button>
        </div>
      </form>

      <script>
        function validateCompare() {
          const checkboxes = document.querySelectorAll('input[name="ids"]:checked');
          if (checkboxes.length < 2) {
            alert('Please select at least two restaurants to compare.');
            return false;
          }
          return true;
        }

        document.addEventListener('DOMContentLoaded', () => {
          const checkboxes = document.querySelectorAll('input[name="ids"]');
          const countSpan = document.getElementById('selected-count');
          const compareButton = document.getElementById('compare-button');

          function updateCompareState() {
            const count = document.querySelectorAll('input[name="ids"]:checked').length;
            countSpan.textContent = String(count);
            compareButton.disabled = count < 2;
          }

          checkboxes.forEach(cb => cb.addEventListener('change', updateCompareState));
          updateCompareState();
        });
      </script>
    `;
  }

  const content = `
    <h1 class="text-3xl font-extrabold text-gray-900 mb-6 tracking-tight text-center">
      Explore Local Restaurants
    </h1>

    ${searchForm}

    <h2 class="text-2xl font-bold text-gray-800 mb-4">
      ${results.length} Results Found
    </h2>

    ${resultsHtml}
  `;

  return layout("Home", content, user);
}
