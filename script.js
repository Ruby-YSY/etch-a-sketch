const gridContainer = document.querySelector(".container");
let gridSize = 0;
let totalCells = Math.pow(gridSize, 2);

function createGrid(size, cells) {
  for (let i = 0; i < cells; i++) {
    const gridItem = document.createElement("div");

    gridItem.classList.add("grid-item");
    gridItem.style.width = 100 / size + "%";
    gridItem.style.height = 100 / size + "%";

    gridContainer.appendChild(gridItem);
  }
}

createGrid(gridSize, totalCells);
handleHoverEvent();

function handleHoverEvent() {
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
}

const createGridButton = document.querySelector("button");

createGridButton.addEventListener("click", () => {
  while (true) {
    const userGridSizeInput = parseInt(
      prompt("What size of grid would you like?"),
    );

    if (
      userGridSizeInput < 0 &&
      userGridSizeInput > 100 &&
      typeof userGridSizeInput !== "number"
    ) {
      alert("Invalid input.");
    } else {
      gridContainer.replaceChildren();
      createGrid(userGridSizeInput, Math.pow(userGridSizeInput, 2));
      handleHoverEvent();
      break;
    }
  }
});
