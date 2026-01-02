function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  let size = 100;
  stroke(0, 85, 255);
  noFill();
  for(let x = 0; x < width + size; x += size) {
    for(let y = 0; y < height + size; y += size) {
      push();
      translate(x, y);
      // p4 symmetry approximation
      for(let i = 0; i < 4; i++) {
        rotate(HALF_PI);
        line(0, 0, size/2, size/4);
        line(size/2, size/4, size/4, size/2);
      }
      pop();
    }
  }
}