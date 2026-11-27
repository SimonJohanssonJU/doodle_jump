import generatePlatforms from "./platform.js";
import setupPlatforms from "./platform.js";
import movePlatform from "./platform.js";
import generateCharacter from "./character.js";
import characterMovement from "./character.js";
import startScreen from "./startscreen.js";
import deathScreen from "./deathscreen.js";

numberOfPlatforms = 6;

let score = 0;
let highestPlank = 0;

setupPlatforms(numberOfPlatforms);

function draw() {
  if (startScreen()) return; // shows the start screen until space is pressed
  if (gameOver) {
    deathScreen(score, resetGame);
    return;
  }

  background(50, 175, 230);
  generateCharacter();
  generatePlatforms(numberOfPlatforms);
  characterMovement();
  collisionDetection();
  drawScore();
  collisionDetection();
}

function setup() {
  createCanvas(500, 700);
}

movePlatform();

function drawScore() {
  textAlign(LEFT, TOP);
  noStroke();
  fill("white");
  textSize(24);
  text("Score: " + score, 15, 15);
}

function resetGame() {
  charX = 200;
  charY = 200;
  charYSpeed = 5;
  isOnPlatform = true;
  gameOver = false;

  score = 0;
  highestPlank = 0;
  setupPlatforms(numberOfPlatforms);
}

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
