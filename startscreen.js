let gameStarted = false;

export default function startScreen() {
  if (gameStarted) return false;

  if (keyIsDown(32)) {
    // 32 = space bar
    gameStarted = true;
    return false;
  }

  background(50, 175, 230);
  textAlign(CENTER, CENTER);

  fill("white");
  stroke("black");
  strokeWeight(4);
  textSize(48);
  text("JUMP GAME", width / 2, height / 3);

  // Blinking prompt
  if (frameCount % 60 < 40) {
    noStroke();
    fill("black");
    textSize(22);
    text("Press SPACE to start", width / 2, height / 2);
  }

  noStroke();
  fill(255, 255, 255, 200);
  textSize(16);
  text("Use the left and right arrow keys to move", width / 2, height / 2 + 60);

  return true;
}
