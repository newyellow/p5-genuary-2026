function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
  noLoop();
}

function draw() {
  background(17);
  stroke(0, 85, 255);
  noFill();
  
  let a = 0;
  let b = 1;
  translate(width/2, height/2);
  
  for(let i = 0; i < 15; i++) {
    let next = a + b;
    rect(0, 0, b * 10, b * 10);
    arc(b * 10, b * 10, b * 20, b * 20, PI, PI + HALF_PI);
    rotate(HALF_PI);
    translate(a * 10, 0);
    a = b;
    b = next;
  }
}