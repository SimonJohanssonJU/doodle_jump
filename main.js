import generatePlatforms from "./platform.js";
import generateCharacter from "./character.js";

numberOfPlatforms = 6;

setupPlatforms(numberOfPlatforms);

function setup() {
  createCanvas(500, 700);
}

function draw() {
  background(50, 175, 230);
  generateCharacter();
  generatePlatforms(numberOfPlatforms);
}
