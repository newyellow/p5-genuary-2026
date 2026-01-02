function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
  noLoop();
}
function draw() {
  background(17);
  stroke(0, 85, 255);
  noFill();
  divide(100, 100, width - 200, height - 200, 5);
}
function divide(x, y, w, h, depth) {
  if(depth > 0) {
    rect(x, y, w, h);
    if(w > h) {
      let nw = w * random(0.3, 0.7);
      divide(x, y, nw, h, depth - 1);
      divide(x + nw, y, w - nw, h, depth - 1);
    } else {
      let nh = h * random(0.3, 0.7);
      divide(x, y, w, nh, depth - 1);
      divide(x, y + nh, w, h - nh, depth - 1);
    }
  }
}