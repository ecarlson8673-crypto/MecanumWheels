// make the graph of the robots movement depending on the heading
{
    // equation to be rendered
    function equation(x) {
        return Math.sin(x + (Math.PI * 0.25));
    }
    // the amount increased everytime
    let input = Math.PI / 200;
    // the past x and y position
    let passed = [0, equation(0)];

    // create lines to make graph
    for (let i = 0; i < 200; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("graphLine");
        line.setAttribute("x1", passed[0]);
        line.setAttribute("y1", (passed[1] + 200) * 100);
        passed[0] = input * i * 2;
        passed[1] = equation(input * i * 2);
        line.setAttribute("x2", passed[0]);
        line.setAttribute("y2", (passed[1] + 200) * 100);
        document.getElementById("graph").appendChild(line);
    }
}