function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  let cols = 15;
  let rows = 15;
  let size = 30;
  let margin = 50;
  let spacingX = (width - margin*2) / cols;
  let spacingY = (height - margin*2) / rows;
  
  stroke(0, 85, 255);
  noFill();
  
  for(let i = 0; i < cols; i++) {
    for(let j = 0; j < rows; j++) {
      let x = margin + i * spacingX;
      let y = margin + j * spacingY;
      let disorder = map(i, 0, cols, 0, 1) * frameCount * 0.1;
      push();
      translate(x, y);
      rotate(random(-disorder, disorder) * 0.01);
      rect(0, 0, size, size);
      pop();
    }
  }
}