function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  translate(width/2, height/2);
  noStroke();
  fill(0, 85, 255);
  // Abstract face structure
  rectMode(CENTER);
  rect(0, 0, 150, 200, 50); // Head
  fill(255);
  rect(-40, -30, 30, 10); // Left eye
  rect(40, -30, 30, 10);  // Right eye
  fill(17);
  rect(0, 40, 60, 2);    // Mouth
  stroke(0, 85, 255);
  noFill();
  strokeWeight(2);
  for(let i = 0; i < 5; i++) {
    line(-75, -100 + i*10, -90, -110 + i*10); // Abstract hair/antennae
    line(75, -100 + i*10, 90, -110 + i*10);
  }
}