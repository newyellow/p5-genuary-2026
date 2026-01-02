function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  noStroke();
  for(let i = 0; i < 10; i++) {
    fill(0, 85, 255, 50);
    let x = width/2 + sin(frameCount * 0.01 + i) * 100;
    let y = height/2 + cos(frameCount * 0.02 + i) * 100;
    circle(x, y, 200);
  }
}