import generatePlatforms from "./platform.js";
import setupPlatforms from "./platform.js";
import movePlatform from "./platform.js";
import generateCharacter from "./character.js";
import characterMovement from "./character.js";
import startScreen from "./startscreen.js";
import deathScreen from "./deathscreen.js";

numberOfPlatforms = 10;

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

  if (charY < 200) {
    let shift = 200 - charY;
    charY = 200;

    for (let i = 0; i < numberOfPlatforms; i++) {
      plankY[i] += shift;
    }
  }

  checkPlatformYPosition(numberOfPlatforms);
}
//}

function setup() {
  createCanvas(500, 700);
}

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
        highestPlank = i;
      }
      plankLandedOn[i] = true;
      break;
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
