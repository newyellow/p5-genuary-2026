function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
}

function draw() {
  background(17);
  stroke(0, 85, 255);
  strokeWeight(4);
  noFill();
  
  let txt = "GENUARY";
  let spacing = 60;
  translate(width/2 - (txt.length * spacing)/2, height/2);
  
  for(let i = 0; i < txt.length; i++) {
    push();
    translate(i * spacing, 0);
    if(txt[i] === 'G') { arc(0, 0, 40, 40, 0.5, TWO_PI-0.5); line(10, 0, 20, 0); }
    else if(txt[i] === 'E') { line(0, -20, 0, 20); line(0, -20, 20, -20); line(0, 0, 15, 0); line(0, 20, 20, 20); }
    else if(txt[i] === 'N') { line(0, 20, 0, -20); line(0, -20, 20, 20); line(20, 20, 20, -20); }
    else if(txt[i] === 'U') { arc(10, 0, 40, 40, 0, PI); line(30, -20, 30, 0); line(-10, -20, -10, 0); }
    else if(txt[i] === 'A') { line(0, 20, 10, -20); line(10, -20, 20, 20); line(3, 5, 17, 5); }
    else if(txt[i] === 'R') { line(0, 20, 0, -20); arc(0, -10, 20, 20, -HALF_PI, HALF_PI); line(0, 0, 20, 20); }
    else if(txt[i] === 'Y') { line(0, -20, 10, 0); line(20, -20, 10, 0); line(10, 0, 10, 20); }
    pop();
  }
}