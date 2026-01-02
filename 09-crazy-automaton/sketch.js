let grid;
let cols, rows;
let resolution = 10;

function setup() {
  createCanvas(windowWidth, windowHeight);
  flex();
  cols = floor(width / resolution);
  rows = floor(height / resolution);
  grid = Array(cols).fill().map(() => Array(rows).fill(0).map(() => Math.random() > 0.9 ? 1 : 0));
}

function draw() {
  background(17);
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      if (grid[i][j] == 1) {
        fill(0, 85, 255);
        noStroke();
        rect(i * resolution, j * resolution, resolution - 1, resolution - 1);
      }
    }
  }

  let next = Array(cols).fill().map(() => Array(rows).fill(0));
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let state = grid[i][j];
      let neighbors = countNeighbors(grid, i, j);
      if (state == 0 && neighbors == 3) next[i][j] = 1;
      else if (state == 1 && (neighbors < 2 || neighbors > 3)) next[i][j] = 0;
      else next[i][j] = state;
    }
  }
  grid = next;
}

function countNeighbors(grid, x, y) {
  let sum = 0;
  for (let i = -1; i < 2; i++) {
    for (let j = -1; j < 2; j++) {
      let col = (x + i + cols) % cols;
      let row = (y + j + rows) % rows;
      sum += grid[col][row];
    }
  }
  sum -= grid[x][y];
  return sum;
}