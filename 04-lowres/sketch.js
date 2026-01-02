function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}

function draw() {
  background(17);
  let res = 20;
  noStroke();
  fill(0, 85, 255);
  
  for(let x = 0; x < width; x += res) {
    for(let y = 0; y < height; y += res) {
      let d = dist(x, y, width/2 + sin(frameCount*0.05)*100, height/2);
      if(d < 150) {
        rect(x, y, res-2, res-2);
      }
    }
  }
}