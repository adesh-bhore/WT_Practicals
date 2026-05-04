const lights = ["red", "yellow", "green"];

let index = 0;

function changeLight(){

    document.getElementById("red").classList.remove("active");
    document.getElementById("yellow").classList.remove("active");
    document.getElementById("green").classList.remove("active");

    document.getElementById(lights[index]).classList.add("active");

    index++;

    if(index > 2){
        index = 0;
    }
}

setInterval(changeLight, 5000);