plankX = [];
plankY = [];
plankType = [];
plankBroken = [];

function amountOfPlatforms(number) {
  for (i = 0; i < number; i++) {
    this.plankX[i] = random(0, 330);
    this.plankY[i] = 460 - i * 80;
    this.plankType[i] = "green";
    this.plankBroken[i] = false;
  }
}

function generatePlatforms(amount) {
  for (i = 0; i < amount; i++) {
    rect(plankX[i], plankY[i], 150, 30);
  }
  plankX[0] = 165;
}
