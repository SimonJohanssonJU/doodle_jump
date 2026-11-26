let charX = 200;
let charY = 200;
let isOnFloor = false;
let isOnPlatform = true;
let charYSpeed = 5;

const gravity = 0.6;
const jumpSpeed = -15;
const floorY = 700;

function generateCharacter() {
  stroke("black");
  strokeWeight(4);
  line(charX - 12, charY + 30, charX - 12, charY + 45);
  line(charX + 12, charY + 30, charX + 12, charY + 45);
  line(charX - 12, charY + 45, charX - 22, charY + 45);
  line(charX + 12, charY + 45, charX + 2, charY + 45);

  fill(160, 210, 60);
  stroke("black");
  strokeWeight(2);
  rect(charX - 25, charY - 30, 50, 65, 20);

  stroke(90, 140, 30);
  strokeWeight(3);
  line(charX - 15, charY + 10, charX + 15, charY + 10);
  line(charX - 15, charY + 20, charX + 15, charY + 20);

  fill(160, 210, 60);
  stroke("black");
  strokeWeight(2);
  rect(charX + 15, charY - 12, 20, 14, 6);

  fill(90, 140, 30);
  noStroke();
  circle(charX + 33, charY - 5, 6);

  fill("white");
  stroke("black");
  strokeWeight(1);
  circle(charX + 5, charY - 18, 16);
  circle(charX + 20, charY - 18, 16);

  fill("black");
  noStroke();
  circle(charX + 8, charY - 18, 6);
  circle(charX + 23, charY - 18, 6);
}

function characterMovement() {
  if (keyIsDown(RIGHT_ARROW)) {
    charX += 10;
  }
  if (keyIsDown(LEFT_ARROW)) {
    charX -= 10;
  }

  if (isOnFloor || isOnPlatform) {
    isOnFloor = false;
    isOnPlatform = false;
    charYSpeed = jumpSpeed;
  }

  charYSpeed += gravity;
  charY += charYSpeed;

  if (charY + 45 >= floorY) {
    charY = floorY - 45;
    charYSpeed = 0;
    isOnFloor = true;
  }
}

function getCharacterXPosition() {
  return charX + 10;
}
function getCharacterYPosition() {
  return charY + 45;
}
