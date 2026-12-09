// The main file of the game. It gets the other files,
// then sets up and runs the game
import deathScreen from "./deathscreen.js";
import Plank from "./platform.js";
import Character from "./character.js";
import StartScreen from "./startscreen.js";

// How many planks there are, and the array that holds them
let numberOfPlatforms = 10;
let plank = [];

// The player character. Holds its own position, speed and state
let character = new Character();

// The start screen. Remembers if the game has been started
let startScreen = new StartScreen();

// The players points
let score = 0;

// Runs every frame. Shows the start screen, the death screen
// or the game itself
function draw() {
  if (startScreen.show()) return; // shows the start screen until space is pressed
  if (character.gameOver) {
    deathScreen(score, resetGame);
    return;
  }

  // Clears the screen and draws the character
  background(50, 175, 230);
  character.generateCharacter();
  // Draws the planks
  for (let i = 0; i < numberOfPlatforms; i++) {
    if (plank[i].plankBroken) {
      continue;
    } else if (!plank[i].plankBroken) {
      plank[i].generatePlatforms(i);
    }
  }
  // Moves the character, checks for landing and shows the score
  character.characterMovement();
  for (let i = 0; i < numberOfPlatforms; i++) {
    if (plank[i].plankMoving) {
      plank[i].movePlank();
    }
  }
  collisionDetection();
  drawScore();

  // Checks when the character is at y===200.
  // If it is, it stops and checks how much
  // it would have moved if it did'nt stop and
  // transfers that movement to the platforms
  if (character.y < 200) {
    let shift = 200 - character.y;
    character.y = 200;

    for (let i = 0; i < numberOfPlatforms; i++) {
      plank[i].plankY += shift;
    }
  }

  // Moves planks that left the screen back to the top. Each one
  // is told if the plank before it in the array is breakable
  for (let i = 0; i < numberOfPlatforms; i++) {
    if (i < 1) {
      plank[i].checkPlatformYPosition(
        plank[numberOfPlatforms - 1].plankBreakable
      );
    } else {
      plank[i].checkPlatformYPosition(plank[i - 1].plankBreakable);
    }
  }
}

// Runs once at the start and creates the canvas and the planks
function setup() {
  createCanvas(500, 700);

  // Creates the planks here, because p5 functions like
  // random() do not exist before p5 has started
  for (let i = 0; i < numberOfPlatforms; i++) {
    plank[i] = new Plank(i);
  }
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
  character.reset();

  score = 0;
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
function collisionDetection() {
  if (character.ySpeed <= 0) return;

  let feetY = character.y + 45;
  let prevFeetY = feetY - character.ySpeed;

  for (let i = 0; i < numberOfPlatforms; i++) {
    let overlapsX =
      character.x + 25 > plank[i].plankX &&
      character.x - 25 < plank[i].plankX + 120;
    let crossedTop = prevFeetY <= plank[i].plankY && feetY >= plank[i].plankY;

    if (overlapsX && crossedTop && !plank[i].plankBreakable) {
      character.y = plank[i].plankY - 45;
      character.ySpeed = 0;
      character.isOnPlatform = true;
      if (!plank[i].plankLandedOn) {
        score += 100;
      }
      plank[i].plankLandedOn = true;
      break;
    } else if (overlapsX && crossedTop && plank[i].plankBreakable && !plank[i].plankBroken) {
      plank[i].plankBroken = true;
    }
  }
}

// This file is a module, so its functions are not global.
// p5 only finds setup and draw if they are put on window
window.setup = setup;
window.draw = draw;
