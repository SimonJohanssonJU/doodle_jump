// A class that holds everything about the player character:
// its position, speed and state, as well as how it is drawn
// and how it moves. main.js creates one with new Character()
export default class Character {
  // All the properties are set up in the constructor
  constructor() {
    // How fast the character falls and how hard it jumps.
    // jumpSpeed is negative since up is a smaller y-value
    this.gravity = 0.6;
    this.jumpSpeed = -15;

    // If the characters feet reach this y-position
    // the game is over
    this.floorY = 700;

    // How many pixels the character moves sideways each frame
    this.moveSpeed = 10;

    // Puts the character at the start position and sets:
    // x/y - the middle of the characters body
    // ySpeed - how fast it moves up (negative) or down (positive)
    // isOnPlatform - true when it has just landed, makes it jump
    // gameOver - true when it falls to the floor, main.js shows
    //            the death screen
    this.reset();
  }

  // Puts the character back at the start position and clears
  // the game over state. Used both when the character is created
  // and when the player restarts the game
  reset() {
    this.x = 200;
    this.y = 200;
    this.ySpeed = 5;
    this.isOnPlatform = true;
    this.gameOver = false;
  }

  // Draws the character. Everything is placed relative to
  // x and y, so the whole character moves when they change
  generateCharacter() {
    // Legs and feet
    stroke("black");
    strokeWeight(4);
    line(this.x - 12, this.y + 30, this.x - 12, this.y + 45);
    line(this.x + 12, this.y + 30, this.x + 12, this.y + 45);
    line(this.x - 12, this.y + 45, this.x - 22, this.y + 45);
    line(this.x + 12, this.y + 45, this.x + 2, this.y + 45);

    // Green body
    fill(160, 210, 60);
    stroke("black");
    strokeWeight(2);
    rect(this.x - 25, this.y - 30, 50, 65, 20);

    // The two stripes on the belly
    stroke(90, 140, 30);
    strokeWeight(3);
    line(this.x - 15, this.y + 10, this.x + 15, this.y + 10);
    line(this.x - 15, this.y + 20, this.x + 15, this.y + 20);

    // The snout
    fill(160, 210, 60);
    stroke("black");
    strokeWeight(2);
    rect(this.x + 15, this.y - 12, 20, 14, 6);

    // The nostril on the snout
    fill(90, 140, 30);
    noStroke();
    circle(this.x + 33, this.y - 5, 6);

    // The whites of the eyes
    fill("white");
    stroke("black");
    strokeWeight(1);
    circle(this.x + 5, this.y - 18, 16);
    circle(this.x + 20, this.y - 18, 16);

    // The pupils
    fill("black");
    noStroke();
    circle(this.x + 8, this.y - 18, 6);
    circle(this.x + 23, this.y - 18, 6);
  }

  // Moves the character every frame. Left and right arrow keys
  // move it sideways, and gravity pulls it down. When it lands
  // on a platform (isOnPlatform) it gets a new jump speed.
  // If the feet reach the floor, the game is over
  characterMovement() {
    // Sideways movement
    if (keyIsDown(RIGHT_ARROW)) {
      this.x += this.moveSpeed;
    }
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= this.moveSpeed;
    }

    // Jumps again as soon as it has landed on a platform
    if (this.isOnPlatform) {
      this.isOnPlatform = false;
      this.ySpeed = this.jumpSpeed;
    }

    // Gravity slowly makes the speed go from up to down
    this.ySpeed += this.gravity;
    this.y += this.ySpeed;

    // Falling down to the floor ends the game
    if (this.y + 45 >= this.floorY) {
      this.gameOver = true;
    }
  }

  // Returns the x-position of the character, slightly
  // to the right of the middle
  getCharacterXPosition() {
    return this.x + 10;
  }

  // Returns the y-position of the characters feet
  getCharacterYPosition() {
    return this.y + 45;
  }
}
