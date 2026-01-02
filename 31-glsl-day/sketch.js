let myShader;
const vert = `
  attribute vec3 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 1.0);
  }
`;
const frag = `
  precision mediump float;
  uniform float u_time;
  uniform vec2 u_resolution;
  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    float color = sin(uv.x * 10.0 + u_time) * cos(uv.y * 10.0 + u_time);
    gl_FragColor = vec4(0.0, 0.3, color + 0.5, 1.0);
  }
`;

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  myShader = createShader(vert, frag);
}
function draw() {
  shader(myShader);
  myShader.setUniform('u_time', frameCount * 0.05);
  myShader.setUniform('u_resolution', [width, height]);
  rect(0, 0, width, height);
}