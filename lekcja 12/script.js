let btn = document.getElementById("run-btn");
let container = document.getElementById("game-container");

function moveButton()
{
    let maxX = container.clientWidth - btn.offsetWidth;
    let maxY = container.clientHeight - btn.offsetHeight;

    let newX = Math.floor(Math.random() * maxX)
    let newY = Math.floor(Math.random() * maxY)

    btn.style.left = newX + "px";
    btn.style.top= newY + "px";
}

btn.addEventListener("mouseover", moveButton);

function changeText()
{
    btn.textContent ="wygrałeś!!!"
}
btn.addEventListener("click", changeText)