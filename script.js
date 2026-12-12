const speed = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");
const distance = document.getElementById("distance");
const road     = document.getElementById("road");
function updateDistance() {
    speedValue.textContent = speed.value + " km/h";
    const v = speed.value / 3.6; 
    const d = (v * v) / (2 * road.value * 9.81);
    distance.textContent = d.toFixed(1) + " meters";
    document.getElementById("brakeBar").value = d;
} 
speed.addEventListener("input", updateDistance);
road.addEventListener("change", updateDistance);   
updateDistance();
const result = document.getElementById("result");
document.getElementById("icyAnswer").onclick = function() { 
    result.textContent = "correct ! Ice has less friction ";
};
document.getElementById("dryAnswer").onclick = function() {
    result.textContent = "wrong ! Try again ";
};
document.getElementById("wetAnswer").onclick = function() {
    result.textContent = "wrong ! Try again ";
};