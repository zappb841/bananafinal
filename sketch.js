let fonte; let monkey;
let points1 = []; let points2 = []; let points3 = [];
let r = 1; let angle = 0; let st = 0.2;

let img;
let x = 30; let y = 300;
let dragging = false;
let offsetX = 0; let offsetY = 0;

function preload() {
  img = loadImage("banana.png");
  fonte = loadFont("BowlbyOne-Regular.ttf");
  monkey = loadImage("monkey.jpg");
}

function setup() {
  createCanvas(400, 400);
  noStroke();
  rectMode(CENTER);
  img.resize(100,70);
  monkey.resize(width,height);
  
  angleMode(DEGREES);
}

function draw() {
  background(0);
  image(monkey,0,0);
  
  d = dist(x,y,250,250);
  st = map(d,20,300,0,2);

  fill(0);
  let changex = map(x,0,width,-10,10);
  let changey = map(y,0,height,-10,10);
  circle(280+changex,190+changey,10);
  circle(310+changex,195+changey,10);
  
  points1 = fonte.textToPoints("BA", 50, 100,90, {
                              sampleFactor:0.2,
                              simplifyThreshold: st
                              });
  points2 = fonte.textToPoints("NA", 50, 220,90, {
                              sampleFactor:0.2,
                              simplifyThreshold: st
                              });
  points3 = fonte.textToPoints("NA", 50, 340,90, {
                              sampleFactor:0.2,
                              simplifyThreshold: st
                              });
  for (let i=0; i<points1.length; i++){
    fill(255,200,0)
    square(points1[i].x,points1[i].y+r*sin(angle + i*10),3);
  }
  for (let i=0; i<points2.length; i++){
    fill(255,200,0)
    square(points2[i].x,points2[i].y+r*sin(angle + i*10),3);
  }
  for (let i=0; i<points3.length; i++){
    fill(255,200,0)
    square(points3[i].x,points3[i].y+r*sin(angle + i*10),3);
  }
  angle += 4;
  
  if (dragging) {
    x = mouseX + offsetX;
    y = mouseY + offsetY;
  }
  image(img, x, y, 100, 70);
  
  push();
  fill(0);
  text("gimme",320,120);
  stroke(0);
  line(335,130,325,140);
  pop();
  image(img, x, y, 100, 70);
}

function mousePressed() {
  // Check if the mouse is inside the image bounds
  if (mouseX > x && mouseX < x + 100 && mouseY > y && mouseY < y + 100) {
    dragging = true;
    // Calculate the offset so the image doesn't "snap" its top-left corner to the mouse
    offsetX = x - mouseX;
    offsetY = y - mouseY;
  }
}

function mouseReleased() {
  dragging = false;
}