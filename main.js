import generatePlatforms from "./platform.js";
import setupPlatforms from "./platform.js";
import movePlatform from "./platform.js";
import generateCharacter from "./character.js";
import characterMovement from "./character.js";
import startScreen from "./startscreen.js";

numberOfPlatforms = 6;

setupPlatforms(numberOfPlatforms);

function draw() {
  if (startScreen()) return; // shows the start screen until space is pressed

  background(50, 175, 230);
  generateCharacter();
  generatePlatforms(numberOfPlatforms);
  characterMovement();
}

function setup() {
  createCanvas(500, 700);
}

function draw() {
  background(50, 175, 230);
  rect(0, 680, width, 20);
  generateCharacter();
  generatePlatforms(numberOfPlatforms);

  characterMovement();
}

movePlatform();

function collisionDetection() {
  if (
    //Code for landing on a platform
    charY + charH < platY + 5 &&
    charY + charH > platY - 5 &&
    charX + charW - 1 > platX &&
    charX + 1 < platX + 100 &&
    charYSpeed > 0
  ) {
    isOnPlatform = true;
    charYSpeed = 0;
    charY = platY - charH;
  } else if (charY + charH < 400) {
    // Gravity if statement
    charYSpeed += gravity;
    charY += charYSpeed;
  } else {
    // Character is on floor
    isOnFloor = true;
    charYSpeed = 0;
    charY = 325;
  }
}

/*

Check when character is att Y = 200
Give speed to platforms making them go down
While platforms are moving, stall the caharcter in midair
When the platforms are not moving anymore, the character
is affected by gravity again.

*/
