import generatePlatforms from "./platform.js";

function setup() {
  createCanvas(500, 700);
}

function draw() {
  background(50, 175, 230);

  generatePlatforms(1);
}
