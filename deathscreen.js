// Shows the game over screen with the final score.
// score is the players score, and onRestart is the function
// that resets the game (resetGame in main.js).
// Returns true while the screen is showing and false when
// the player has pressed space to play again
export default function deathScreen(score, onRestart) {
  // Space (key code 32) restarts the game
  if (keyIsDown(32)) {
    onRestart();
    return false;
  }

  // Blue background and centered text
  background(50, 175, 230);
  textAlign(CENTER, CENTER);

  // The GAME OVER title
  fill("white");
  stroke("black");
  strokeWeight(4);
  textSize(48);
  text("GAME OVER", width / 2, height / 3);

  // The final score
  noStroke();
  fill("white");
  textSize(28);
  text("Score: " + score, width / 2, height / 2 - 40);

  // Makes the restart text blink. It is visible for 40
  // of every 60 frames
  if (frameCount % 60 < 40) {
    noStroke();
    fill("black");
    textSize(22);
    text("Press SPACE to play again", width / 2, height / 2 + 20);
  }

  return true;
}
