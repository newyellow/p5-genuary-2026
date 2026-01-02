let population = [];
function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
  for(let i = 0; i < 100; i++) population.push({x: random(width), y: random(height), size: random(10, 50)});
}
function draw() {
  background(17);
  population.forEach(p => {
    p.x += random(-2, 2);
    p.y += random(-2, 2);
    fill(0, 85, 255, 150);
    circle(p.x, p.y, p.size);
  });
  // Simplified selection: keep those closer to center
  population = population.sort((a, b) => dist(a.x, a.y, width/2, height/2) - dist(b.x, b.y, width/2, height/2));
  if(population.length > 50) population.pop();
  if(population.length < 100) population.push({x: random(width), y: random(height), size: random(10, 50)});
}