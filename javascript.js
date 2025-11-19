function createGrid(squareNumber) {
    for (let i = 0; i < squareNumber ** 2; i++) {
    const square = document.createElement("div");
    square.classList = "square";
    square.style.width = (gridSize / squareNumber) + "px";
    square.style.height = (gridSize / squareNumber) + "px";
    square.style.opacity = 0.1;
    grid.appendChild(square);
    }
    const squares = document.querySelectorAll(".square");
    squares.forEach((square) => {
    square.addEventListener("mouseover", () => {
        let randomR = Math.floor(Math.random() * 255);
        let randomG = Math.floor(Math.random() * 255);
        let randomB = Math.floor(Math.random() * 255);
        square.style.backgroundColor = "rgb(" + randomR + "," + randomG + "," + randomB + ")";
        square.style.borderColor = "rgb(" + randomR + "," + randomG + "," + randomB + ")";
        let newOpacity = Number(square.style.opacity) + 0.1;
        console.log(newOpacity);
        square.style.opacity = newOpacity;
    })
})
}



const grid = document.querySelector(".grid");
const gridSize = 960;
const squareNumber = 16;

createGrid(squareNumber);


const button = document.querySelector("button");
button.addEventListener ("click", () => {
    let newSize = 101;
    while (newSize > 100) {
        newSize = prompt("How many squares by side (max = 100) for the new grid? ");
    }
    // Remove all children of the grid to clear it
    while (grid.firstChild) {
        grid.removeChild(grid.firstChild);
    }
    createGrid(newSize);
})

