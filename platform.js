// Variables for planks
plankX = [];
plankY = [];
plankBreakable = [];
plankBroken = [];
plankHeight = 15;
plankWidth = 120;

plankSpeed = -15;

function setupPlatforms(number) {
  for (i = 0; i < number; i++) {
    this.plankX[i] = random(0, 330);
    this.plankY[i] = 600 - i * 80;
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
    rect(this.plankX[i], this.plankY[i], plankWidth, plankHeight);
  }
}

function movePlatform() {
  if (plankSpeed < 0) {
    plankSpeed += 0.1;
  }
  this.plankY[i] -= plankSpeed;
}

function getPlankXPosition(i) {
  return this.plankX[i];
}
function getPlankYPosition(i) {
  return this.plankY[i];
}
function getPlankHeight() {
  return plankHeight;
}
function getPlankWidth() {
  return plankWidth;
}

/*
Kolla y position på platformen, när den är utanför skärmen, 
skapa en ny palttform
*/
