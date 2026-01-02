function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  stroke(0, 85, 255);
  noFill();
  let size = 50;
  for(let x = 100; x < width - 100; x += size * 1.5) {
    for(let y = 100; y < height - 100; y += size * 1.5) {
      push();
      translate(x, y);
      rotate(frameCount * 0.01);
      rectMode(CENTER);
      rect(0, 0, size, size);
      rect(5, 5, size, size);
      line(-size/2, -size/2, -size/2 + 5, -size/2 + 5);
      line(size/2, -size/2, size/2 + 5, -size/2 + 5);
      line(size/2, size/2, size/2 + 5, size/2 + 5);
      line(-size/2, size/2, -size/2 + 5, size/2 + 5);
      pop();
    }
  }
}