export default class Plank {
  // Constructor for planks
  constructor(i) {
    // The size and speed of every plank
    this.plankHeight = 15;
    this.plankWidth = 120;
    this.plankSpeed = 7;
    this.plankType = 0;

    // The position of the plank. Planks are placed 80 pixels
    // apart, and the x-position is random
    this.plankX = random(0, 300);
    this.plankY = 640 - i * 80;

    // True when the character has already landed on this plank
    this.plankLandedOn = false;
    this.plankBroken = false;

    // Sets the first planks to a normal planks so the 
    // player can start the game. The rest are random
    //if (i < 10) {
    this.plankBreakable = false;
    this.plankMoving = false;
    /*} else {
      // 20% chance that the planks are breakable, and 20% chance 
      // that they are moving. The rest are normal planks.
      this.plankType = Math.random();
      if (this.plankType > 0.8) {
        this.plankBreakable = true;
        this.plankMoving = false;
      } else if (this.plankType < 0.2) {
        this.plankBreakable = false;
        this.plankMoving = true;
      } else {
        this.plankBreakable = false;
        this.plankMoving = false;
      }
    }*/

    // Draws all the planks
    this.generatePlatforms = function () {
      if (this.plankBreakable) {
        fill("brown");
      } else if (this.plankMoving) {
        fill("white");
      } else {
        fill("green");
      }
      rect(this.plankX, this.plankY, this.plankWidth, this.plankHeight);
    };

    // Checks if a plank is outside of the screen. If it
    // is, it is put above the screen and recycled as a
    // new platform.
    // Also randomizes if it is a breakable plank or
    // not again, making sure there can not be 2 breakable
    // planks in a row.
    this.checkPlatformYPosition = function (prevPlank) {
      if (this.plankY > 700) {
        this.plankY = -80;
        this.plankX = random(0, 300);

        this.plankLandedOn = false;
        this.plankBroken = false;

        this.plankType = Math.random();
        if (this.plankType > 0.8 && !prevPlank) {
          this.plankBreakable = true;
          this.plankMoving = false;
        } else if (this.plankType < 0.2) {
          this.plankBreakable = false;
          this.plankMoving = true;
        } else {
          this.plankBreakable = false;
          this.plankMoving = false;
        }
      }
    };

    this.movePlank = function () {
      this.plankX += this.plankSpeed;
      if (this.plankX + this.plankWidth > 499 || this.plankX < 1) {
        this.plankSpeed *= -1;
      }
    };
  }
}
