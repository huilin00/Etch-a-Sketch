// create 16x16 grid 
const container = document.querySelector(".container");

function makeNewGrid(n) {
    for (i = 0; i < n * n; i++) {
    const square = document.createElement("div");
    square.setAttribute("class", "square");
    const percent = (1/n) * 100;
    square.style.flex = `0 0 ${percent}%`;
    container.appendChild(square);
    square.addEventListener("mouseover", function() {
        const red = Math.floor(Math.random() * 256);
        const green = Math.floor(Math.random() * 256);
        const blue = Math.floor(Math.random() * 256);
        const color = `rgb(${red}, ${green}, ${blue})`
        square.style.backgroundColor = color;
    })
}
}

function removeOldGrid() {
    const squares = document.querySelectorAll(".square");
    Array.from(squares).forEach((square) => container.removeChild(square));
}

function clearGrid() {
    const squares = document.querySelectorAll(".square");
    Array.from(squares).forEach((square) => square.style.backgroundColor = "white");
}


const button = document.createElement("button");
button.textContent = "Build gird";
button.setAttribute("class", "build");
let newGridSize;
button.addEventListener("click", function() {
    const userInput = prompt("Please enter the number of squares per side");
    newGridSize = userInput > 100 ? 100: userInput; // limit to 100
    removeOldGrid();
    makeNewGrid(newGridSize);
});
container.before(button);

makeNewGrid(16); // initialize the page with a 16 by 16 grid

// add a clear button
const clearButton = document.createElement("button");
clearButton.setAttribute("class", "clear");
clearButton.textContent = "Clear gird";
clearButton.addEventListener("click", function() {
    clearGrid();
});
button.after(clearButton);


