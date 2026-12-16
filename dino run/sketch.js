let background1
let dino
let cactis1
let cactis2
let cactis3
let aroplane
let dinoX
let dinoY
let cactis1X
let cactis1Y
let gamespeed
let dinoverlocityY
let gravidy = 0.8
let ground = 400
let isgameover = false
let score = 0
let gameover

async function setup() {
  createCanvas(510, 510);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
background1 = await loadImage("New Piskel (1).png")
dino = await loadImage("dino.png")
cactis1 = await loadImage("cactis.png")
cactis2 = await loadImage("2 cakti.png")
cactis3 = await loadImage("2 cakti (1).png")
aroplane = await loadImage("2 cakti (2).png")
  gameover = await loadImage("game over (1).png")
  dinoX = 43
  dinoY = 400
  cactisX = 500
  gamespeed = 6
  dinoverlocityY = 0
}

function draw() {
  if (isgameover === true){
    image(gameover,0 ,0)
    gamespeed = 0 }
  else {
  background(background1);
  image(dino,dinoX,dinoY)
  image(cactis1, cactisX, 400)

  cactisX = cactisX - gamespeed
if(cactisX < -25) {cactisX = width; }

  dinoY = dinoY + dinoverlocityY


  dinoverlocityY = dinoverlocityY + gravidy

  if (dinoY > ground) {
  dinoY = ground
    dinoverlocityY = 0;
  }

  if (dinoX + 40 > cactis1X && dinoX < cactis1X + 25 && dinoY + 40 > cactis1Y) {isgameover = true}

 
  }
  
}

function mousePressed() {
  console.log("X " + mouseX + " Y " + mouseY)

  
}




function keyPressed() {
  if (key == ' ') { // Check if the Spacebar was pressed
    
    if (isgameover == true) {
      // Reset the game
      isgameover = false;
      score = 0;
      gameSpeed = 6;
      cactus1X = width;
      dinoY = ground;
    } else if (dinoY == ground) {
      dinoverlocityY = -15; 
    }
  }
}
  
