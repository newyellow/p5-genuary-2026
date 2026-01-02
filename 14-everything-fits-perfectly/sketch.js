function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  stroke(0, 85, 255);
  noFill();
  let r = 30;
  let h = r * Math.sqrt(3);
  for(let x = 0; x < width + r; x += r * 1.5) {
    let offset = 0;
    for(let y = 0; y < height + h; y += h) {
      if((x / (r * 1.5)) % 2 == 1) offset = h / 2;
      else offset = 0;
      drawHex(x, y + offset, r);
    }
  }
}
function drawHex(x, y, r) {
  beginShape();
  for(let a = 0; a < TWO_PI; a += PI/3) {
    vertex(x + r * Math.cos(a), y + r * Math.sin(a));
  }
  endShape(CLOSE);
}