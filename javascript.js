function createGrid(squareNumber) {
    for (let i = 0; i < squareNumber ** 2; i++) {
    const square = document.createElement("div");
    square.classList = "square";
    square.id = i;
    grid.appendChild(square);
    }
}


const grid = document.querySelector(".grid");
const gridSize = 960;
const squareNumber = 16;

createGrid(squareNumber);


const squares = document.querySelectorAll(".square");
squares.forEach((square) => {
    square.addEventListener("mouseover", () => {
    square.classList.add("hovered_square");
})
})