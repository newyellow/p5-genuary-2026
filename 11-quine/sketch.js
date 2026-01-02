let code = "function setup() { createCanvas(windowWidth, windowHeight); flex(); }";
function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  fill(0, 85, 255);
  textSize(12);
  textAlign(LEFT, TOP);
  let c = setup.toString() + "\n" + draw.toString();
  text(c, 20, 20, width - 40, height - 40);
}