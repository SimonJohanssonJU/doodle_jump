// Variables for planks
plankX = [];
plankY = [];
plankBreakable = [];
plankBroken = [];
plankSpeed = -15;

function setupPlatforms(number) {
  for (i = 0; i < number; i++) {
    this.plankX[i] = random(0, 330);
    this.plankY[i] = 460 - i * 80;
    //this.plankBreakable[i] = false;
    this.plankBroken[i] = false;

    if (Math.random() > 0.8) {
      this.plankBreakable[i] = true;
    } else {
      this.plankBreakable[i] = false;
    }
  }
  plankX[0] = 165;
}

function generatePlatforms(number) {
  for (i = 0; i < number; i++) {
    if (this.plankBreakable[i]) {
      fill("brown");
    } else {
      fill("green");
    }
    rect(plankX[i], plankY[i], 120, 15);
  }
}

function movePlatform() {
  if (plankSpeed < 0) {
    plankSpeed += 0.1;
  }
  this.plankY[i] -= plankSpeed;
}

/*
Kolla y position på platformen, när den är utanför skärmen, 
skapa en ny palttform
*/
