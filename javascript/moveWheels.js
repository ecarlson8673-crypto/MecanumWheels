// move the wheels using svg lines
{
    // position of the lines (x1, y1, x2, y2)
    let FL = [];
    let FR = [];
    let BL = [];
    let BR = [];

    // add the lines to the svg containers
    let y1 = -50;
    let y2 = 0;
    for (let i = 0; i < 8; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("wheelLines");
        FL[i] = [0, y1, 50, y2];
        y1 += 19;
        y2 += 19;
        line.setAttribute("x1", FL[i][0]);
        line.setAttribute("x2", FL[i][2]);
        line.setAttribute("y1", FL[i][1]);
        line.setAttribute("y2", FL[i][3]);
        line.id = `FL${i}`;
        document.getElementById("FL").appendChild(line);
    }

    y1 = 0;
    y2 = -50;
    for (let i = 0; i < 8; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("wheelLines");
        FR[i] = [0, y1, 50, y2];
        y1 += 19;
        y2 += 19;
        line.setAttribute("x1", FR[i][0]);
        line.setAttribute("x2", FR[i][2]);
        line.setAttribute("y1", FR[i][1]);
        line.setAttribute("y2", FR[i][3]);
        line.id = `FR${i}`;
        document.getElementById("FR").appendChild(line);
    }

    y1 = -50;
    y2 = 0;
    for (let i = 0; i < 8; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("wheelLines");
        BR[i] = [0, y1, 50, y2];
        y1 += 19;
        y2 += 19;
        line.setAttribute("x1", BR[i][0]);
        line.setAttribute("x2", BR[i][2]);
        line.setAttribute("y1", BR[i][1]);
        line.setAttribute("y2", BR[i][3]);
        line.id = `BR${i}`;
        document.getElementById("BR").appendChild(line);
    }

    y1 = 0;
    y2 = -50;
    for (let i = 0; i < 8; i++) {
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.classList.add("wheelLines");
        BL[i] = [0, y1, 50, y2];
        y1 += 19;
        y2 += 19;
        line.setAttribute("x1", BL[i][0]);
        line.setAttribute("x2", BL[i][2]);
        line.setAttribute("y1", BL[i][1]);
        line.setAttribute("y2", BL[i][3]);
        line.id = `BL${i}`;
        document.getElementById("BL").appendChild(line);
    }

    let currentTime = new Date().getTime();
    let timeFL = new Date().getTime();
    let timeFR = new Date().getTime();
    setInterval(move, 2);
    function move() {
        // get current time
        currentTime = new Date().getTime();

        // find the amount the wheels are going to be moving
        let FR_BL = Math.sin(angle + Math.PI*0.25);
        let FL_BR = -Math.sin(angle - Math.PI*0.25);

        // change wheel speed for FR and BL
        if (currentTime > timeFR + (15 / Math.abs(FR_BL * speed))) {
            timeFR = new Date().getTime();

            // move the lines on the wheels to represent the robot moving
            for (let i = 0; i < 8; i++) {
                // front right wheel
                if (FR_BL > 0) {
                    FR[i][1] -= 2;
                    FR[i][3] -= 2;
                } else {
                    FR[i][1] += 2;
                    FR[i][3] += 2;
                }
                
                document.getElementById(`FR${i}`).setAttribute("y1", FR[i][1]);
                document.getElementById(`FR${i}`).setAttribute("y2", FR[i][3]);
                
                if (FR[i][1] > 150) {
                    FR[i][1] = 0;
                    FR[i][3] = -50;
                } else if (FR[i][3] < -50) {
                    FR[i][1] = 150;
                    FR[i][3] = 100;
                }
                
                // back left wheel
                if (FR_BL > 0) {
                    BL[i][1] -= 2;
                    BL[i][3] -= 2;
                } else {
                    BL[i][1] += 2;
                    BL[i][3] += 2;
                }
                
                document.getElementById(`BL${i}`).setAttribute("y1", BL[i][1]);
                document.getElementById(`BL${i}`).setAttribute("y2", BL[i][3]);
                
                if (BL[i][1] > 150) {
                    BL[i][1] = 0;
                    BL[i][3] = -50;
                } else if (BL[i][3] < -50) {
                    BL[i][1] = 150;
                    BL[i][3] = 100;
                }
            }
        }
        
        // change wheel speed for FL and BR
        if (currentTime > timeFL + (15 / Math.abs(FL_BR * speed))) {
            timeFL = new Date().getTime();

            for (let i = 0; i < 8; i++) {            
                // front left wheel
                if (FL_BR > 0) {
                    FL[i][1] -= 2;
                    FL[i][3] -= 2;
                } else {
                    FL[i][1] += 2;
                    FL[i][3] += 2;
                }
        
                document.getElementById(`FL${i}`).setAttribute("y1", FL[i][1]);
                document.getElementById(`FL${i}`).setAttribute("y2", FL[i][3]);
        
                if (FL[i][3] > 150) {
                    FL[i][1] = -50;
                    FL[i][3] = 0;
                } else if (FL[i][1] < -50) {
                    FL[i][1] = 100;
                    FL[i][3] = 150;
                }

                // back right wheel
                if (FL_BR > 0) {
                    BR[i][1] -= 2;
                    BR[i][3] -= 2;
                } else {
                    BR[i][1] += 2;
                    BR[i][3] += 2;
                }
        
                document.getElementById(`BR${i}`).setAttribute("y1", BR[i][1]);
                document.getElementById(`BR${i}`).setAttribute("y2", BR[i][3]);
        
                if (BR[i][3] > 150) {
                    BR[i][1] = -50;
                    BR[i][3] = 0;
                } else if (BR[i][1] < -50) {
                    BR[i][1] = 100;
                    BR[i][3] = 150;
                }
            }
        }    
    }
}