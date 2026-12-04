export default class Plank {
  plankX;
  plankY;
  plankLandedOn;
  plankBreakable;

  plankHeight = 15;
  plankWidth = 120;
  plankSpeed = 10;

  // Constructor for planks
  constructor(i) {
    this.plankX = random(0, 300);
    this.plankY = 600 - i * 80;
    this.plankLandedOn = false;

    if (Math.random() > 0.8) {
      this.plankBreakable = true;
    } else {
      this.plankBreakable = false;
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
        } else {
          this.plankBreakable = false;
        }
      }
    };
  }
}
