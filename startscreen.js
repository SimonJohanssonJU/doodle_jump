// A class for the start screen. It remembers if the game
// has been started, and draws the title screen until the
// player presses space. main.js creates one with new StartScreen()
export default class StartScreen {
  constructor() {
    // True when the player has pressed space to start the game.
    // It is a property on the object so it is not reset every frame
    this.gameStarted = false;

    // The key code for the space bar
    this.startKey = 32;
  }

  // Shows the start screen until the player presses space.
  // Returns true while the screen is showing and false when
  // the game should run (main.js uses this in draw())
  show() {
    // Once the game has started, the screen is never shown again
    if (this.gameStarted) return false;

    // Pressing space starts the game
    if (keyIsDown(this.startKey)) {
      this.gameStarted = true;
      return false;
    }

    // Blue background and centered text
    background(50, 175, 230);
    textAlign(CENTER, CENTER);

    // The JUMP GAME title
    fill("white");
    stroke("black");
    strokeWeight(4);
    textSize(48);
    text("JUMP GAME", width / 2, height / 3);

    // Makes the start text blink. It is visible for 40
    // of every 60 frames
    if (frameCount % 60 < 40) {
      noStroke();
      fill("black");
      textSize(22);
      text("Press SPACE to start", width / 2, height / 2);
    }

    // Short explanation of the controls
    noStroke();
    fill(255, 255, 255, 200);
    textSize(16);
    text(
      "Use the left and right arrow keys to move",
      width / 2,
      height / 2 + 60,
    );

    return true;
  }
}
