function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  stroke(0, 85, 255);
  // Intentional "off-by-one" or overflow behavior
  for(let i = 0; i < 1000; i++) {
    let x = (i * frameCount) % width;
    let y = (i * i) % height;
    point(x, y);
  }
}