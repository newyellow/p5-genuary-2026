function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}

function draw() {
  background(17);
  translate(width/2, height/2);
  stroke(0, 85, 255);
  noFill();
  
  beginShape();
  for(let a = 0; a < TWO_PI; a += 0.01) {
    let r = 200 + Math.sin(a * 10 + frameCount * 0.05) * 50;
    let x = r * Math.cos(a);
    let y = r * Math.sin(a);
    vertex(x, y);
  }
  endShape(CLOSE);
}