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
