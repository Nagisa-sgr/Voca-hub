const buttons = document.querySelectorAll("nav button");
const screens = document.querySelectorAll(".screen");

function show(id) {
    screens.forEach((s) => s.classList.toggle("active", s.id === id));
}

buttons.forEach((b) => {
    b.addEventListener("click", () => show(b.dataset.screen));
});

show("List");