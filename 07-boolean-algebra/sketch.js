function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}

function draw() {
  background(17);
  let x1 = width/2 - 50 + sin(frameCount*0.02)*50;
  let x2 = width/2 + 50 + cos(frameCount*0.02)*50;
  
  noStroke();
  fill(255, 50);
  ellipse(x1, height/2, 200, 200);
  fill(0, 85, 255, 150);
  ellipse(x2, height/2, 200, 200);
  
  stroke(255);
  strokeWeight(2);
  noFill();
  textAlign(CENTER);
  text("A ∩ B", width/2, height/2 + 150);
}