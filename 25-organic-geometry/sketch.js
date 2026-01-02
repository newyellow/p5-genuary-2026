function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  translate(width/2, height/2);
  stroke(0, 85, 255);
  noFill();
  for(let i = 0; i < 5; i++) {
    beginShape();
    for(let a = 0; a < TWO_PI; a += 0.1) {
      let r = 100 + i * 20 + sin(a * 3 + frameCount * 0.05) * 20;
      let x = r * Math.cos(a);
      let y = r * Math.sin(a);
      vertex(x, y);
    }
    endShape(CLOSE);
  }
}