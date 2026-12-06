// move the line on the circle to change the angle of the bot is moving at
document.addEventListener("mousedown", mouseDown);
function mouseDown() {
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

        // change the force vectors on the wheels
        let FR_BL = Math.sin(angle + Math.PI*0.25);
        if (Math.round(FR_BL / 1000) * 1000 > 0) {
            let x = FR_BL * 60;
            let points = "10,2 20,2 20," + x + " 28," + x + " 15," + (x + 10) + " 2," + x + " 10," + x;
            document.getElementById("arrowFR").setAttribute("points", points);
            document.getElementById("vectorFR").style.transform = `rotate(${135}deg)`;
            document.getElementById("arrowBL").setAttribute("points", points);
            document.getElementById("vectorBL").style.transform = `rotate(${135}deg)`;
            document.getElementById("ex").innerHTML = points;
        } else if (Math.round(FR_BL / 1000) * 1000 < 0) {
            let x = -FR_BL * 60;
            let points = "10,2 20,2 20," + x + " 28," + x + " 15," + (x + 10) + " 2," + x + " 10," + x;
            document.getElementById("arrowFR").setAttribute("points", points);
            document.getElementById("vectorFR").style.transform = `rotate(${315}deg)`;
            document.getElementById("arrowBL").setAttribute("points", points);
            document.getElementById("vectorBL").style.transform = `rotate(${315}deg)`;
        } else {
            document.getElementById("arrowFR").setAttribute("points", "");
            document.getElementById("arrowBL").setAttribute("points", "");
        }
        
        let FL_BR = -Math.sin(angle - Math.PI*0.25);
        if (Math.round(FL_BR * 1000) / 1000 > 0) {
            let x = FL_BR * 60;
            let points = "10,2 20,2 20," + x + " 28," + x + " 15," + (x + 10) + " 2," + x + " 10," + x;
            document.getElementById("arrowFL").setAttribute("points", points);
            document.getElementById("vectorFL").style.transform = `rotate(${225}deg)`;
            document.getElementById("arrowBR").setAttribute("points", points);
            document.getElementById("vectorBR").style.transform = `rotate(${225}deg)`;
        } else if (Math.round(FL_BR * 1000) / 1000 < 0) {
            let x = -FL_BR * 60;
            let points = "10,2 20,2 20," + x + " 28," + x + " 15," + (x + 10) + " 2," + x + " 10," + x;
            document.getElementById("arrowFL").setAttribute("points", points);
            document.getElementById("vectorFL").style.transform = `rotate(${45}deg)`;
            document.getElementById("arrowBR").setAttribute("points", points);
            document.getElementById("vectorBR").style.transform = `rotate(${45}deg)`;
        } else {
            document.getElementById("arrowFL").setAttribute("points", "");
            document.getElementById("arrowBR").setAttribute("points", "");
        }
    }
}