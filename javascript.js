const grid = document.querySelector(".grid");
const gridSize = 960;
const squareNumber = 16;
for (let i = 0; i < squareNumber ** 2; i++) {
    const square = document.createElement("div");
    square.classList = "square";
    grid.appendChild(square);
}