function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}

function draw() {
  let on = (frameCount % 60) < 30;
  background(on ? 255 : 17);
  
  noStroke();
  fill(on ? 17 : 0, 85, 255);
  rectMode(CENTER);
  rect(width/2, height/2, 200, 200);
}