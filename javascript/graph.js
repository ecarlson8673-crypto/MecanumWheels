// make the graph of the robots movement depending on the heading
{
    // equation to be rendered
    function equationR(x) {
        return Math.sin(x + (Math.PI * 0.25));
    }
    // the past x and y position
    let passed = [0, equationR(0)];

    // create lines to make graph
    for (let i = 0; i < 130; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("graphLineR");
        line.setAttribute("x1", passed[0]);
        line.setAttribute("y1", -((passed[1] * 100) - 150));
        passed[0] = i * 4;
        passed[1] = equationR(i / 10);
        line.setAttribute("x2", passed[0]);
        line.setAttribute("y2", -((passed[1] * 100) - 150));
        line.id = `R${i}`;
        line.onmouseover = displayAmount;
        document.getElementById("graph").appendChild(line);
    }

    function equationB(x) {
        return -Math.sin(x - (Math.PI * 0.25));
    }
    // passed x and y posiitons
    passed = [0, equationB(0)];

    // create lines to make graph two
    for (let i = 0; i < 130; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("graphLineB");
        line.setAttribute("x1", passed[0]);
        line.setAttribute("y1", -((passed[1] * 100) - 150));
        passed[0] = i * 4;
        passed[1] = equationB(i / 10);
        line.setAttribute("x2", passed[0]);
        line.setAttribute("y2", -((passed[1] * 100) - 150));
        line.id = `B${i}`;
        line.onmouseover = displayAmount;
        document.getElementById("graph").appendChild(line);
    }

    // the position of the mouse to check if it has moved
    let currentMouseX;
    let currentMouseY;
    function displayAmount(i) {
        let amount = String(i.currentTarget.id);
        let x = Number(amount.replace("B", "").replace("R", "")) / 10;
        if (amount.includes("B")) {
            amount = equationB(x);
        } else {
            amount = equationR(x);
        }
        document.getElementById("coords").style.display = "";
        document.getElementById("coords").style.left = `${mouseX - 10}px`;
        document.getElementById("coords").style.top = `${mouseY + 20}px`;
        currentMouseX = mouseX;
        currentMouseY = mouseY;
        document.getElementById("coords").innerHTML = "(" + (Math.round(((x * 10) - 63) * 2 * Math.PI / 63 * 1000) / 1000) + ", " + (Math.round(amount * 1000) / 1000) + ")";
        document.getElementById("ex").innerHTML = "(" + (Math.round(((x * 10) - 63) * 2 * Math.PI / 63 * 1000) / 1000) + ", " + (Math.round(amount * 1000) / 1000) + ")";
    }

    // use setInterval to delay removing coords
    setInterval(removeCoords, 100);
    function removeCoords() {
        // if mouse has moved clear the tooltop
        if (currentMouseX - 10 > mouseX || currentMouseX + 10 < mouseX && currentMouseY - 10 > mouseY || currentMouseY + 10 < mouseY) {
            document.getElementById("coords").style.display = "none";
        }
    }
}