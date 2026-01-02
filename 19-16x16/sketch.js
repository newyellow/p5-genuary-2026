function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  let size = Math.min(width, height) * 0.8;
  let step = size / 16;
  translate(width/2 - size/2, height/2 - size/2);
  
  for(let i = 0; i < 16; i++) {
    for(let j = 0; j < 16; j++) {
      let val = noise(i * 0.1, j * 0.1, frameCount * 0.01);
      if(val > 0.5) {
        fill(0, 85, 255);
        noStroke();
        rect(i * step, j * step, step - 2, step - 2);
      }
    }
  }
}