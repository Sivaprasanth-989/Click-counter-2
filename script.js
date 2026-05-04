let counterElement = document.getElementById("counterValue");

let previousItem = localStorage.getItem("clickCount");

if (previousItem === null) {
    previousItem = 0;
} else {
    previousItem = parseInt(previousItem);
}

counterElement.textContent = previousItem;

// let incrementBtn = document.getElementById("incrementBtn");

function clickButton() {
    previousItem = previousItem + 1;
    counterElement.textContent = previousItem;
    localStorage.setItem("clickCount", previousItem);
}