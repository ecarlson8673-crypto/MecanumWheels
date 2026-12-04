// make the graph of the robots movement depending on the heading
{
    // equation to be rendered
    function equationB(x) {
        return Math.sin(x + (Math.PI * 0.25));
    }
    // the past x and y position
    let passed = [0, equationB(0)];

    // create lines to make graph
    for (let i = 0; i < 130; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("graphLineR");
        line.setAttribute("x1", passed[0]);
        line.setAttribute("y1", -((passed[1] * 100) - 150));
        passed[0] = i * 4;
        passed[1] = equationB(i / 10);
        line.setAttribute("x2", passed[0]);
        line.setAttribute("y2", -((passed[1] * 100) - 150));
        line.id = `R${i}`;
        line.onmouseover = displayAmount;
        document.getElementById("graph").appendChild(line);
    }

    function equationR(x) {
        return -Math.sin(x - (Math.PI * 0.25));
    }
    // passed x and y posiitons
    passed = [0, equationR(0)];

    // create lines to make graph two
    for (let i = 0; i < 130; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("graphLineB");
        line.setAttribute("x1", passed[0]);
        line.setAttribute("y1", -((passed[1] * 100) - 150));
        passed[0] = i * 4;
        passed[1] = equationR(i / 10);
        line.setAttribute("x2", passed[0]);
        line.setAttribute("y2", -((passed[1] * 100) - 150));
        line.id = `B${i}`;
        line.onmouseover = displayAmount;
        document.getElementById("graph").appendChild(line);
    }

    function displayAmount(i) {
        let amount = String(i.currentTarget.id);
        /*if (String(amount).inlcudes("B")) {
            document.getElementById("ex").innerHTML = "B";
            //amount = equationB(Number(amount.replace("B", "")));
        } else {
            document.getElementById("ex").innerHTML = "R";
            //amount = equationR(Number(amount.replace("R", "")));
        }*/
        document.getElementById("ex").innerHTML = typeof amount;
        document.getElementById("ex").innerHTML = amount;
    }
}