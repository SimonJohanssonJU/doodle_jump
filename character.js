let x = 200;
let y = 200;

function setup() {
  createCanvas(400, 400);
}

function generateCharacter() {
  //background(250, 245, 220);

  stroke("black");
  strokeWeight(4);
  line(x - 12, y + 30, x - 12, y + 45);
  line(x + 12, y + 30, x + 12, y + 45);
  line(x - 12, y + 45, x - 22, y + 45);
  line(x + 12, y + 45, x + 2, y + 45);

  fill(160, 210, 60);
  stroke("black");
  strokeWeight(2);
  rect(x - 25, y - 30, 50, 65, 20);

  stroke(90, 140, 30);
  strokeWeight(3);
  line(x - 15, y + 10, x + 15, y + 10);
  line(x - 15, y + 20, x + 15, y + 20);

  fill(160, 210, 60);
  stroke("black");
  strokeWeight(2);
  rect(x + 15, y - 12, 20, 14, 6);

  fill(90, 140, 30);
  noStroke();
  circle(x + 33, y - 5, 6);

  fill("white");
  stroke("black");
  strokeWeight(1);
  circle(x + 5, y - 18, 16);
  circle(x + 20, y - 18, 16);

  fill("black");
  noStroke();
  circle(x + 8, y - 18, 6);
  circle(x + 23, y - 18, 6);
}
