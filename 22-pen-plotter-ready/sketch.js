function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(255);
  stroke(17);
  noFill();
  for(let i = 0; i < 20; i++) {
    let r = 50 + i * 10;
    beginShape();
    for(let a = 0; a < TWO_PI; a += 0.1) {
      let x = width/2 + r * Math.cos(a) + noise(i, a) * 20;
      let y = height/2 + r * Math.sin(a) + noise(i, a+10) * 20;
      vertex(x, y);
    }
    endShape(CLOSE);
  }
}