
/* PETER XEE UNIVERSE
   INTERACTIVE SYSTEM
*/

const PETER_XEE = {
  name: "PETER XEE",
  universe: "PETER XEE UNIVERSE",
  version: "2.0"
};

// Live digital clock
function updateClock() {
  const clock = document.getElementById("xee-clock");

  if (clock) {
    clock.textContent = new Date().toLocaleTimeString();
  }
}

setInterval(updateClock, 1000);
updateClock();

// Mobile navigation
function toggleMenu() {
  const menu = document.getElementById("xee-menu");

  if (menu) {
    menu.classList.toggle("active");
  }
}

// Search website content
function xeeSearch() {
  const input = document.getElementById("xee-search");

  if (!input) return;

  const query = input.value.toLowerCase().trim();

  document.querySelectorAll("[data-xee-search]").forEach(item => {
    const matches = item.textContent.toLowerCase().includes(query);
    item.style.display = matches ? "" : "none";
  });
}

// Welcome system
function xeeWelcome() {
  console.log(
    "PETER XEE UNIVERSE ONLINE"
  );

  console.log(
    "Impossible Visuals. Infinite Possibilities."
  );
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  xeeWelcome();

  const search = document.getElementById("xee-search");

  if (search) {
    search.addEventListener("input", xeeSearch);
  }
});
