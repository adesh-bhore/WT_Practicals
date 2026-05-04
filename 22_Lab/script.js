const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 500;

let shape = "line";

let startX = null;
let startY = null;

canvas.addEventListener("click", function(event){

    const rect = canvas.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if(startX === null && startY === null){

        startX = x;
        startY = y;

        ctx.fillStyle = "red";

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
    }

    else{

        if(shape === "line"){

            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(x, y);

            ctx.strokeStyle = "blue";
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        else if(shape === "rectangle"){

            const width = x - startX;
            const height = y - startY;

            ctx.beginPath();
            ctx.rect(startX, startY, width, height);

            ctx.strokeStyle = "green";
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        startX = null;
        startY = null;
    }
});