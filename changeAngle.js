// move the line on the circle to change the angle of the bot is moving at
document.addEventListener("mousedown", changeDown);
function changeDown() {
    // get the position of the mouse relative to the circle
    if (mouseX > 20 && mouseX < 170 && mouseY > 20 && mouseY < 170) {
        mouseDown = true;
        document.getElementById("ex").innerHTML = "down";
    }
}

document.addEventListener("mouseup", mouseUp);
function mouseUp() {
    document.getElementById("ex").innerHTML = "up";
    mouseDown = false;
}

// track the position of the mouse
document.addEventListener("mousemove", moveMouse);
function moveMouse(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
    document.getElementById("ex").innerHTML = mouseX + " " + mouseY;
}

// change the angle is the mouse is down
setInterval(changeAngle, 50);
function changeAngle() {
    if (mouseDown == true) {
        // set the center of the circle as (0, 0)
        let centerX = mouseX - 95;
        let centerY = mouseY - 95;

        // change the length of the line
        document.getElementById("line").setAttribute("x2", mouseX);
        document.getElementById("line").setAttribute("y2", mouseY);
    }
}