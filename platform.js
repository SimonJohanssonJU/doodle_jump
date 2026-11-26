plankX = [];
plankY = [];
plankType = [];
plankBroken = [];

function draw() {
  background(50, 175, 230);

  generatePlatforms(1);
}

function generatePlatforms(amount) {
  for (i = 0; i < amount; i++) {
    this.plankX[i] = random(0, 330);
    this.plankY[i] = 460 - i * 80;
    this.plankType[i] = "green";
    this.plankBroken[i] = false;

    rect(plankX[i], plankY[i], 150, 50);
  }
  plankX[0] = 165;
}
