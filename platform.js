export default class Plank {
  // Constructor for planks
  constructor(i) {
    // The size and speed of every plank
    this.plankHeight = 15;
    this.plankWidth = 120;
    this.plankSpeed = 10;

    // The position of the plank. Planks are placed 80 pixels
    // apart, and the x-position is random
    this.plankX = random(0, 300);
    this.plankY = 600 - i * 80;

    // True when the character has already landed on this plank
    this.plankLandedOn = false;

    // About 20% of the planks are breakable
    if (Math.random() > 0.8) {
      this.plankBreakable = true;
      this.plankBroken = false;
    } else {
      this.plankBreakable = false;
      this.plankBroken = false;
    }

    // Draws all the planks
    this.generatePlatforms = function () {
      if (this.plankBreakable) {
        fill("brown");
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
      if (this.plankY > 750) {
        this.plankY = -50;
        this.plankX = random(0, 300);
        this.plankLandedOn = false;
        if (Math.random() > 0.8 && !prevPlank) {
          this.plankBreakable = true;
          this.plankBroken = false;
        } else {
          this.plankBreakable = false;
          this.plankBroken = false;
        }
      }
    };
  }
}
