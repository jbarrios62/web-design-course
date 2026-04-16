const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
let isDrawing = false;

//drawing elements
ctx.strokeStyle = "black";
ctx.lineWidth = 2;
ctx.lineCap = "round";

canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY); // Moves pen to mouse location
});

canvas.addEventListener("mousemove", (e) => {
  if (isDrawing) {
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke(); // Actually draws the line
  }
});

canvas.addEventListener("mouseup", () => {
  isDrawing = false;
});

//button elements
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}