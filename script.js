let x = 0;
let y = 0;

function rotateCube() {
  x += 90;
  y += 90;

  document.getElementById("cube").style.transform =
    `rotateX(${x}deg) rotateY(${y}deg)`;
}