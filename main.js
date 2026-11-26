import generatePlatforms from "./platform.js";
import setupPlatforms from "./platform.js";
import movePlatform from "./platform.js";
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

movePlatform();

/*

Check when character is att Y = 200
Give speed to platforms making them go down
While platforms are moving, stall the caharcter in midair
When the platforms are not moving anymore, the character
is affected by gravity again.

*/
