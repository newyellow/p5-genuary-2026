function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  let size = 40;
  stroke(255);
  noFill();
  for(let x = 100; x < width - 100; x += size) {
    for(let y = 100; y < height - 100; y += size) {
      if(x > width/2 && x < width/2 + size && y > height/2 && y < height/2 + size) {
        push();
        translate(x + size/2, y + size/2);
        rotate(0.1); // The "glitch"
        rectMode(CENTER);
        rect(0, 0, size-4, size-4);
        pop();
      } else {
        rect(x, y, size-4, size-4);
      }
    }
  }
}