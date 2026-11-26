// Variables for planks
plankX = [];
plankY = [];
plankBreakable = [];
plankBroken = [];
plankSpeed = 5;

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
  }
  plankX[0] = 165;

  plankY[i] -= plankSpeed;
}
