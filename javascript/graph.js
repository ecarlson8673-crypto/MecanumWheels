// make the graph of the robots movement depending on the heading
{
    // equation to be rendered
    function equation(x) {
        return Math.sin(x + (Math.PI * 0.25));
    }
    // the amount increased everytime
    let input = Math.PI / 100;
    // the past x and y position
    let passed = [0, equation(0)];

    // create lines to make graph
    for (let i = 0; i < 120; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("graphLine");
        line.setAttribute("x1", passed[0]);
        line.setAttribute("y1", (passed[1] * 100) + 150);
        passed[0] = i * 4;
        passed[1] = equation(i / 10);
        line.setAttribute("x2", passed[0]);
        line.setAttribute("y2", (passed[1] * 100) + 150);
        document.getElementById("graph").appendChild(line);
    }
}