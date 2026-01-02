function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
  noLoop();
}

function draw() {
  background(17);
  stroke(0, 85, 255);
  noFill();
  
  for(let i = 0; i < 50; i++) {
    let w = random(20, 60);
    let h = random(50, 200);
    let x = random(width);
    let y = height - h;
    rect(x, y, w, h);
    for(let wy = y + 10; wy < height; wy += 15) {
      line(x + 5, wy, x + w - 5, wy);
    }
  }
}