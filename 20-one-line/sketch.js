function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  noFill();
  stroke(0, 85, 255);
  beginShape();
  for(let i = 0; i < 500; i++) {
    let t = i * 0.1 + frameCount * 0.01;
    let x = width/2 + Math.sin(t) * (i * 0.5);
    let y = height/2 + Math.cos(t * 1.5) * (i * 0.5);
    vertex(x, y);
  }
  endShape();
}