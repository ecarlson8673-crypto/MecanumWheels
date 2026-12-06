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
    //document.getElementById("coords").style.display = "none";
}

// change the angle is the mouse is down
setInterval(changeAngle, 50);
function changeAngle() {
    if (mouseDown == true) {
        // mouse compared to the center of the circle as (0, 0)
        let centerX = mouseX - 95;
        let centerY = mouseY - 95;

        // change the length of the line
        document.getElementById("line").setAttribute("x2", centerX + 75);
        document.getElementById("line").setAttribute("y2", centerY + 75);

        angle = Math.atan2(-centerX, -centerY);
        speed = Math.hypot(centerX, centerY);

        // scale speed so that it does not exceed 100% (1)
        speed = speed / 75;
        if (speed > 1) {
            speed = 1;
        }

        // move the line on the graph to show the speed going to the wheels
        let line = document.getElementById("angle");
        line.setAttribute("x1", ((angle / Math.PI) * 125) + 250);
        line.setAttribute("x2", ((angle / Math.PI) * 125) + 250);

        // change the speed and heading of the robot information
        document.getElementById("heading").innerHTML = Math.round(angle * 1000) / 1000;
        document.getElementById("speed").innerHTML = Math.round(speed * 100);
        document.getElementById("redSpeed").innerHTML = Math.round(equationR(angle) * 100);
        document.getElementById("blueSpeed").innerHTML = Math.round(equationB(angle) * 100);

        // change the forces on the wheels

    }
}