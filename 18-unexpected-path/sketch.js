let px, py;
function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
  background(17);
  px = width/2;
  py = height/2;
}
function draw() {
  stroke(0, 85, 255, 100);
  let step = 10;
  let r = Math.random();
  let nx = px;
  let ny = py;
  if(r < 0.25) nx += step;
  else if(r < 0.5) nx -= step;
  else if(r < 0.75) ny += step;
  else ny -= step;
  
  line(px, py, nx, ny);
  px = nx;
  py = ny;
  
  if(px < 0 || px > width || py < 0 || py > height) {
    px = width/2;
    py = height/2;
  }
}