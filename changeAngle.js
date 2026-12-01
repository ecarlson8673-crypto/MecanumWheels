// move the line on the circle to change the angle of the bot is moving at
document.addEventListener("mousedown", changeAngle);
function changeAngle() {
    // get the position of the mouse relative to the circle
    if (mouseX > 20 && mouseX < 170 && mouseY > 20 && mouseY < 170) {
        document.getElementById("ex").innerHTML = "down";
    }
}

// track the position of the mouse
document.addEventListener("mousemove", moveMouse);
function moveMouse(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
    document.getElementById("ex").innerHTML = mouseX + " " + mouseY;
}