plankX = [];
plankY = [];
plankLandedOn = [];
plankBreakable = [];
plankHeight = 15;
plankWidth = 120;
plankSpeed = 10;

// Decides the starting position for planks
// Randomizes the horizontal position except
// for the first plank
// Also randomizes if it is a breakable plank or
// not again, making sure there can not be 2 breakable
//  planks in a row.
function setupPlatforms(number) {
  for (i = 0; i < number; i++) {
    this.plankX[i] = random(0, 300);
    this.plankY[i] = 600 - i * 80;
    this.plankLandedOn[i] = false;

    if (Math.random() > 0.8) {
      this.plankBreakable[i] = true;
    } else {
      this.plankBreakable[i] = false;
    }
  }
  plankX[0] = 165;
}

// Draws all the planks
function generatePlatforms(number) {
  for (i = 0; i < number; i++) {
    if (this.plankBreakable[i]) {
      fill("brown");
    } else {
      fill("green");
    }
    rect(this.plankX[i], this.plankY[i], plankWidth, plankHeight);
  }
}

// Checks if a plank is outside of the screen. If it
// is, it is put above the screen and recycled as a
// new platform.
// Also randomizes if it is a breakable plank or
// not again, making sure there can not be 2 breakable
//  planks in a row.
function checkPlatformYPosition(number) {
  for (let i = 0; i < number; i++) {
    if (this.plankY[i] > 750) {
      this.plankY[i] = -50;
      this.plankX[i] = random(0, 300);
      this.plankLandedOn[i] = false;
      if (Math.random() > 0.8 && !plankBreakable[i - 1]) {
        this.plankBreakable[i] = true;
      } else {
        this.plankBreakable[i] = false;
      }
    }
  }
}
