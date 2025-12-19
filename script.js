// ======================
// ELEMENTS
// ======================
const btnToggle = document.getElementById("btnAction");
const textDesc = document.getElementById("desc");
const btnDark = document.getElementById("toggleDark");
const btnMore = document.getElementById("btnMore");
const moreInfo = document.getElementById("moreInfo");

const countEl = document.getElementById("count");
const btnPlus = document.getElementById("btnPlus");
const btnMinus = document.getElementById("btnMinus");
const btnReset = document.getElementById("btnReset");

// ======================
// STATE
// ======================
let count = 0;

// ======================
// FUNCTIONS
// ======================
function toggleTextStyle(event) {
  event.preventDefault();
  const active = textDesc.classList.toggle("is-active");
  btnToggle.textContent = active ? "Matikan Style" : "Aktifkan Style";
}

function toggleDarkMode(event) {
  event.preventDefault();
  const isDark = document.body.classList.toggle("dark");
  btnDark.textContent = isDark ? "Light Mode" : "Dark Mode";
}

function toggleMoreInfo(event) {
  event.preventDefault();
  const isVisible = moreInfo.classList.toggle("hidden");
  btnMore.textContent = isVisible ? "Read More" : "Read Less";
}

function updateCount() {
  countEl.textContent = count;
}

function increment() {
  count++;
  updateCount();
}

function decrement() {
  count--;
  updateCount();
}

function resetCount() {
  count = 0;
  updateCount();
}

// ======================
// EVENTS
// ======================
btnToggle.addEventListener("click", toggleTextStyle);
btnDark.addEventListener("click", toggleDarkMode);
btnMore.addEventListener("click", toggleMoreInfo);

btnPlus.addEventListener("click", increment);
btnMinus.addEventListener("click", decrement);
btnReset.addEventListener("click", resetCount);
