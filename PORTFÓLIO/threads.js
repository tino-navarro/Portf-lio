const canvas = document.getElementById("threads-bg");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

let t = 0;
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const lines = 20; // quantidade de linhas
  const step = canvas.height / lines;

  for (let i = 0; i < lines; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * step);

    for (let x = 0; x <= canvas.width; x += 20) {
      const y =
        i * step +
        Math.sin((x + t + i * 50) * 0.01) * 20;
      ctx.lineTo(x, y);
    }

    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  t += 2; // velocidade da animação
  requestAnimationFrame(draw);
}

draw();