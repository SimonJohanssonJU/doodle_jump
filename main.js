// We will not need any of these. All we need to
// import are the classes, see row 11
import generatePlatforms from "./platform.js";
import setupPlatforms from "./platform.js";
import generateCharacter from "./character.js";
import characterMovement from "./character.js";
import startScreen from "./startscreen.js";
import deathScreen from "./deathscreen.js";

// Fixed code with classes
import Plank from "./platform.js";

let numberOfPlatforms = 10;
let plank = [];

let score = 0;

// Loop that creates an array of plank-objects and
// sets up all the coordinates for the planks
for (let i = 0; i < numberOfPlatforms; i++) {
  plank[i] = new Plank(i);
}

function draw() {
  if (startScreen()) return; // shows the start screen until space is pressed
  if (gameOver) {
    deathScreen(score, resetGame);
    return;
  }

  background(50, 175, 230);
  generateCharacter();
  // Draws the planks
  for (let i = 0; i < numberOfPlatforms; i++) {
    plank[i].generatePlatforms(i);
  }
  characterMovement();
  collisionDetection();
  drawScore();
  collisionDetection();

  // Checks when the character is at y===200.
  // If it is, it stops and checks how much
  // it would have moved if it did'nt stop and
  // transfers that movement to the platforms
  if (charY < 200) {
    let shift = 200 - charY;
    charY = 200;

    for (let i = 0; i < numberOfPlatforms; i++) {
      plank[i].plankY += shift;
    }
  }

  for (let i = 0; i < numberOfPlatforms; i++) {
    if (i < 1) {
      plank[i].checkPlatformYPosition(
        plank[numberOfPlatforms - 1].plankBreakable,
      );
    } else {
      plank[i].checkPlatformYPosition(plank[i - 1].plankBreakable);
    }
  }
}

function setup() {
  createCanvas(500, 700);
}

// Writes the score
function drawScore() {
  textAlign(LEFT, TOP);
  noStroke();
  fill("white");
  textSize(24);
  text("Score: " + score, 15, 15);
}

// Resets the characters position and makes new platforms
function resetGame() {
  charX = 200;
  charY = 200;
  charYSpeed = 5;
  isOnPlatform = true;
  gameOver = false;

  score = 0;
  //setupPlatforms(numberOfPlatforms);
  for (let i = 0; i < numberOfPlatforms; i++) {
    plank[i] = new Plank(i);
  }
}

// Checks collision by looking where the characters feet
// are as well as where they were to see if it is on a
// plank, then sets its position to the planks y-position
// and checks if the character has jumped on that platform
// before. If they have, they just jump again, otherwise
// they get points.
/*function collisionDetection() {
  if (charYSpeed <= 0) return;

  let feetY = charY + 45;
  let prevFeetY = feetY - charYSpeed;

  for (let i = 0; i < numberOfPlatforms; i++) {
    let overlapsX = charX + 25 > plankX[i] && charX - 25 < plankX[i] + 120;
    let crossedTop = prevFeetY <= plankY[i] && feetY >= plankY[i];

    if (overlapsX && crossedTop && !plankBreakable[i]) {
      charY = plankY[i] - 45;
      charYSpeed = 0;
      isOnPlatform = true;
      if (!plankLandedOn[i]) {
        score += 100;
      }
      plankLandedOn[i] = true;
      break;
    }
  }
}*/

// Checks collision by looking where the characters feet
// are as well as where they were to see if it is on a
// plank, then sets its position to the planks y-position
// and checks if the character has jumped on that platform
// before. If they have, they just jump again, otherwise
// they get points.
function collisionDetection() {
  if (charYSpeed <= 0) return;

  let feetY = charY + 45;
  let prevFeetY = feetY - charYSpeed;

  for (let i = 0; i < numberOfPlatforms; i++) {
    let overlapsX =
      charX + 25 > plank[i].plankX && charX - 25 < plank[i].plankX + 120;
    let crossedTop = prevFeetY <= plank[i].plankY && feetY >= plank[i].plankY;

    if (overlapsX && crossedTop && !plank[i].plankBreakable) {
      charY = plank[i].plankY - 45;
      charYSpeed = 0;
      isOnPlatform = true;
      if (!plank[i].plankLandedOn) {
        score += 100;
      }
      plank[i].plankLandedOn = true;
      break;
    }
  }
}
