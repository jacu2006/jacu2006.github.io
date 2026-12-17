"use strict";
const filters = document.querySelector(".filters");
const cards = [...document.querySelectorAll("#project-grid [data-category]")];
const status = document.querySelector("#filter-status");
if (filters && cards.length && status) {
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button || !filters.contains(button)) return;
    const category = button.dataset.filter;
    let count = 0;
    for (const card of cards) {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) count++;
    }
    for (const option of filters.querySelectorAll("button")) {
      option.setAttribute("aria-pressed", String(option === button));
    }
    status.textContent = count + (count === 1 ? " proyecto visible." : " proyectos visibles.");
  });
}

