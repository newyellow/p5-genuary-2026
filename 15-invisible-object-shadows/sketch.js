function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}
function draw() {
  background(17);
  let mx = mouseX || width/2;
  let my = mouseY || height/2;
  
  // Invisible object is at center
  let cx = width/2;
  let cy = height/2;
  let r = 100;
  
  // Shadows
  noStroke();
  fill(10, 10, 30);
  beginShape();
  for(let a = 0; a < TWO_PI; a += 0.1) {
    let ox = cx + r * Math.cos(a);
    let oy = cy + r * Math.sin(a);
    let dx = ox - mx;
    let dy = oy - my;
    vertex(ox, oy);
    vertex(ox + dx * 10, oy + dy * 10);
  }
  endShape(CLOSE);
  
  // Light source
  fill(255, 255, 200, 50);
  circle(mx, my, 20);
}