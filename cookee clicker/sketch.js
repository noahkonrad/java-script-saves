let background1;
let clicker;
let partsshopbuy;
let paintshopbuy;
let bodyshopbuy;
let wheelshopbuy;
let cuplershopbuy;
let numCookies;
let partsupgrade;
let bodyupgrade;
let paintupgrade;
let wheelupgrade;
let cuplerupgrade;
let countTime;

async function setup() {
  createCanvas(2000, 2000);

  background1 = await loadImage("backround (3)-1.png");
  clicker = await loadImage("main_locomotive.png");
  partsshopbuy = await loadImage("1.png");
  paintshopbuy = await loadImage("3.png");
  bodyshopbuy = await loadImage("2.png");
  wheelshopbuy = await loadImage("4.png");
  cuplershopbuy = await loadImage("5.png");
  partsupgrade = 0;
  bodyupgrade = 0;
  paintupgrade = 0;
  wheelupgrade = 0;
  cuplerupgrade = 0;
  countTime = 0;
  numCookies = 0;
}

function draw() {
  background(220);

  if (background1) image(background1, 0, 0, 2000, 2000);
  if (clicker) image(clicker, 0, 751, 612, 611);
  if (partsshopbuy) image(partsshopbuy, 1564, 247, 397, 365);
  if (bodyshopbuy) image(bodyshopbuy, 1564, 649, 396, 363);
  if (paintshopbuy) image(paintshopbuy, 1566, 1035, 376, 303);
  if (wheelshopbuy) image(wheelshopbuy, 1563, 1358, 375, 284);
  if (cuplershopbuy) image(cuplershopbuy, 1563, 1685, 372, 284);

  textAlign(CENTER, CENTER);
  textSize(170);
  fill(0, 0, 0);
  text(Math.floor(numCookies), 306, 303);

  // Cost text next to each icon
  textSize(70);
  text("75", 1480, 430);
  text("100", 1480, 830);
  text("25", 1480, 1185);
  text("25", 1480, 1500);
  text("25", 1480, 1825);

  countTime++;
  if (countTime % 60 === 0) {
    numCookies = numCookies + (partsupgrade * 30) + (bodyupgrade * 40) + (paintupgrade * 10) + (wheelupgrade * 10) + (cuplerupgrade * 10);
  }
}

function mousePressed() {
  if (mouseX > 0 && mouseX < 614 && mouseY > 752 && mouseY < 1362) {
    numCookies++;
  }

  if (mouseX > 1564 && mouseX < 1959 && mouseY > 248 && mouseY < 614) {
    if (numCookies >= 75) {
      partsupgrade++;
      numCookies = numCookies - 75;
    }
  }

  if (mouseX > 1564 && mouseX < 1959 && mouseY > 649 && mouseY < 1012) {
    if (numCookies >= 100) {
      bodyupgrade++;
      numCookies = numCookies - 100;
    }
  }

  if (mouseX > 1566 && mouseX < 1942 && mouseY > 1035 && mouseY < 1338) {
    if (numCookies >= 25) {
      paintupgrade++;
      numCookies = numCookies - 25;
    }
  }

  if (mouseX > 1563 && mouseX < 1938 && mouseY > 1358 && mouseY < 1642) {
    if (numCookies >= 25) {
      wheelupgrade++;
      numCookies = numCookies - 25;
    }
  }

  if (mouseX > 1563 && mouseX < 1935 && mouseY > 1685 && mouseY < 1969) {
    if (numCookies >= 25) {
      cuplerupgrade++;
      numCookies = numCookies - 25;
    }
  }
}