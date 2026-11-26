let charX = 200;
let charY = 200;
let isOnFloor = false;
let isOnPlatform = false;
let charYSpeed = 5;

function generateCharacter() {
  //background(250, 245, 220);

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
    charY -= 10;
    isOnFloor = false;
    isOnPlatform = false;
    charYSpeed = -15;
  }
}
