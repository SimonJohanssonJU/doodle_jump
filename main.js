import generatePlatforms from "./platform.js";

numberOfPlatforms = 6;

amountOfPlatforms(numberOfPlatforms);

function setup() {
  createCanvas(500, 700);
}

function draw() {
  background(50, 175, 230);

  generatePlatforms(numberOfPlatforms);
}
