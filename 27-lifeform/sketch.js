let pos, vel;
function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
  pos = createVector(width/2, height/2);
  vel = p5.Vector.random2D();
}
function draw() {
  background(17, 20); // Trail effect
  vel.add(p5.Vector.random2D().mult(0.5));
  vel.limit(5);
  pos.add(vel);
  if(pos.x < 0) pos.x = width;
  if(pos.x > width) pos.x = 0;
  if(pos.y < 0) pos.y = height;
  if(pos.y > height) pos.y = 0;
  fill(0, 85, 255);
  noStroke();
  circle(pos.x, pos.y, 10);
}