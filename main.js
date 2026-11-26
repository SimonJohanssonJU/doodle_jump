import generatePlatforms from "./platform.js";
import setupPlatforms from "./platform.js";
import movePlatform from "./platform.js";
import generateCharacter from "./character.js";
import characterMovement from "./character.js";

charYSpeed = 1;

numberOfPlatforms = 7;

setupPlatforms(numberOfPlatforms);

function setup() {
  createCanvas(500, 700);
}

function draw() {
  background(50, 175, 230);
  generatePlatforms(numberOfPlatforms);
  generateCharacter();

  characterMovement();
}

movePlatform();

function collisionDetection() {
  for (i = 0; i < numberOfPlatforms; i++) {
    if (
      //Code for landing on a platform
      getCharacterYPosition < getPlankYPosition(i) + 5 &&
      getCharacterYPosition > getPlankYPosition(i) - 5 &&
      getCharacterXPosition - 1 > getPlankXPosition(i) &&
      getCharacterXPosition + 1 < getPlankXPosition(i) + getPlankWidth() &&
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
}

/*

Check when character is att Y = 200
Give speed to platforms making them go down
While platforms are moving, stall the caharcter in midair
When the platforms are not moving anymore, the character
is affected by gravity again.

*/
