let t = 0;
function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}

function draw() {
  background(17);
  t += 0.05;
  
  let y = height/2 + sin(t) * height/4;
  let stretch = 1 + cos(t) * 0.3;
  let squash = 1 / stretch;
  
  fill(0, 85, 255);
  noStroke();
  rectMode(CENTER);
  rect(width/2, y, 100 * squash, 100 * stretch, 10);
}