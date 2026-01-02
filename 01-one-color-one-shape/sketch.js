function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}

function draw() {
  background(17);
  fill(0, 85, 255);
  noStroke();
  let size = min(width, height) * 0.5;
  circle(width/2, height/2, size);
}