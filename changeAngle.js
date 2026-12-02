// move the line on the circle to change the angle of the bot is moving at
document.addEventListener("mousedown", changeDown);
function changeDown() {
    // get the position of the mouse relative to the circle
    if (mouseX > 20 && mouseX < 170 && mouseY > 20 && mouseY < 170) {
        mouseDown = true;
    }
}

document.addEventListener("mouseup", mouseUp);
function mouseUp() {
    mouseDown = false;
}

// track the position of the mouse
document.addEventListener("mousemove", moveMouse);
function moveMouse(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
}

// change the angle is the mouse is down
setInterval(changeAngle, 50);
function changeAngle() {
    if (mouseDown == true) {
        // set the center of the circle as (0, 0)
        let centerX = mouseX - 20;
        let centerY = mouseY - 20;

        // change the length of the line
        document.getElementById("line").setAttribute("x2", centerX);
        document.getElementById("line").setAttribute("y2", centerY);

        angle = Math.atan2(-centerX - 75, -centerY - 75);
        speed = Math.hypot(centerX - 75, centerY - 75);

        // scale speed so that it does not exceed 100% (1)
        speed = speed / 75;
        if (speed > 1) {
            speed = 1;
        }

        document.getElementById("ex").innerHTML = angle + " " + speed;
    }
}