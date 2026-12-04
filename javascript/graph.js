// make the graph of the robots movement depending on the heading
{
    // equation to be rendered
    function equation(x) {
        return Math.sin(x + (Math.PI * 0.25));
    }
    // the past x and y position
    let passed = [0, equation(0)];

    // create lines to make graph
    for (let i = 0; i < 130; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("graphLineR");
        line.setAttribute("x1", passed[0]);
        line.setAttribute("y1", -((passed[1] * 100) - 150));
        passed[0] = i * 4;
        passed[1] = equation(i / 10);
        line.setAttribute("x2", passed[0]);
        line.setAttribute("y2", -((passed[1] * 100) - 150));
        line.id = `B${i}`;
        document.getElementById("graph").appendChild(line);
    }
    for (let i = 0; i < 130; i++) {
        let title = document.createElementNS("http://www.w3.org/2000/svg", "title");
        title.innerHTML = equation(i / 10);
        document.getElementById(`B${i}`).appendChild(title);
    }

    function equationTwo(x) {
        return -Math.sin(x - (Math.PI * 0.25));
    }
    // passed x and y posiitons
    passed = [0, equationTwo(0)];

    // create lines to make graph two
    for (let i = 0; i < 130; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("graphLineB");
        line.setAttribute("x1", passed[0]);
        line.setAttribute("y1", -((passed[1] * 100) - 150));
        passed[0] = i * 4;
        passed[1] = equationTwo(i / 10);
        line.setAttribute("x2", passed[0]);
        line.setAttribute("y2", -((passed[1] * 100) - 150));
        line.id = `R${i}`;
        document.getElementById("graph").appendChild(line);
    }
    for (let i = 0; i < 130; i++) {
        let title = document.createElementNS("http://www.w3.org/2000/svg", "title");
        title.innerHTML = equationTwo(i / 10);
        document.getElementById(`R${i}`).appendChild(title);
    }
}