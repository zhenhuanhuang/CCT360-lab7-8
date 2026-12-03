// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
// - One update() function: filter the items, draw them, update #count.
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
// - #searchBox (input event) sets query. Ignore capital letters.
// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", !isHidden);
});
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";

  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});
// Return the display label for a menu price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}
const savedIds = [];
// Build one menu card from one item.
function cardHTML(item) {
 const isSaved = savedIds.includes(item.id);
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h3 class="card-title">${item.title}</h3>
          <p>${item.category} · ${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary mt-auto save-btn${isSaved ? " is-saved" : ""}"
        data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>`;
}

const tourList = document.querySelector("#tourList");


const savedCount = document.querySelector("#savedCount");

// Toggle the clicked item's saved state and update the count.
tourList.addEventListener("click", event => {
  const button = event.target.closest(".save-btn");
  if (!button) return;

  const id = Number(button.dataset.id);
  const isSaved = button.classList.toggle("is-saved");

  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }

  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", isSaved);
  savedCount.textContent = savedIds.length;
});
const count = document.querySelector("#count");
const searchBox = document.querySelector("#searchBox");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeCategory = "All";
let query = "";

// Apply both filters and draw the matching cards.
function update() {
  const shown = items.filter(item =>
    (activeCategory === "All" || item.category === activeCategory) &&
    item.title.toLowerCase().includes(query)
  );

  if (shown.length === 0) {
    tourList.innerHTML = "<p>No items match your search.</p>";
  } else {
    tourList.innerHTML = shown.map(cardHTML).join("");
  }

  count.textContent = `Showing ${shown.length} of ${items.length} items`;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    filterButtons.forEach(filterButton => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", isActive);
    });

    update();
  });
});

searchBox.addEventListener("input", () => {
  query = searchBox.value.toLowerCase();
  update();
});

update();