function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
  noLoop();
}
function draw() {
  background(255);
  noStroke();
  fill(0, 85, 255);
  rect(width*0.2, height*0.1, width*0.6, height*0.1);
  fill(255, 0, 0);
  circle(width*0.5, height*0.5, 200);
  fill(0);
  rect(width*0.2, height*0.7, width*0.1, height*0.2);
  fill(255, 200, 0);
  triangle(width*0.7, height*0.7, width*0.8, height*0.9, width*0.6, height*0.9);
}