let background1
let dino
let cactis1
let cactis2
let cactis3
let aroplane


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
  
}

function draw() {
  background(background1);
  
}