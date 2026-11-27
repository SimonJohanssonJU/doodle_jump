export default function deathScreen(score, onRestart) {
  if (keyIsDown(32)) {
    onRestart();
    return false;
  }

  background(50, 175, 230);
  textAlign(CENTER, CENTER);

  fill("white");
  stroke("black");
  strokeWeight(4);
  textSize(48);
  text("GAME OVER", width / 2, height / 3);

  noStroke();
  fill("white");
  textSize(28);
  text("Score: " + score, width / 2, height / 2 - 40);

  if (frameCount % 60 < 40) {
    noStroke();
    fill("black");
    textSize(22);
    text("Press SPACE to play again", width / 2, height / 2 + 20);
  }

  return true;
}
