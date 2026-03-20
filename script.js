const gridContainer = document.querySelector(".container");
const gridSize = 16;
const totalCells = Math.pow(gridSize, 2);

function createGrid() {
  for (let i = 0; i < totalCells; i++) {
    const gridItem = document.createElement("div");

    gridItem.classList.add("grid-item");
    gridItem.style.width = 100 / gridSize + "%";
    gridItem.style.height = 100 / gridSize + "%";

    gridContainer.appendChild(gridItem);
  }
}

createGrid();

const gridItems = document.querySelectorAll(".grid-item");

gridItems.forEach((grid) => {
  grid.addEventListener("mouseover", (event) => {
    event.target.style.backgroundColor = getRandomColor();
  });
});

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}
