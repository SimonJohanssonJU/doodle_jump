// Variables for planks
plankX = [];
plankY = [];
plankBreakable = [];
plankBroken = [];
plankSpeed = -1;

function setupPlatforms(number) {
  for (i = 0; i < number; i++) {
    this.plankX[i] = random(0, 330);
    this.plankY[i] = 460 - i * 80;
    this.plankBreakable[i] = false;
    this.plankBroken[i] = false;
  }
}

function generatePlatforms(number) {
  for (i = 0; i < number; i++) {
    rect(plankX[i], plankY[i], 150, 30);

    //this.plankY[i] -= plankSpeed;
  }
  plankX[0] = 165;
}
