let background1;
let clicker;
let partsshopbuy;
let paintshopbuy;
let bodyshopbuy;
let wheelshopbuy;
let cuplershopbuy;

let partsupgrade = 0;
let countTime = 0;
let numCookies = 0;

async function setup() {
  createCanvas(2000, 2000);

  background1 = await loadImage("backround (3)-1.png");
  clicker = await loadImage("main_locomotive.png");
  partsshopbuy = await loadImage("1.png");
  paintshopbuy = await loadImage("3.png");
  bodyshopbuy = await loadImage("2.png");
  wheelshopbuy = await loadImage("4.png");
  cuplershopbuy = await loadImage("5.png");
}

function draw() {
  background(220);

  if (background1) image(background1, 0, 0, 2000, 2000);
  if (clicker) image(clicker, 0, 751, 612, 611);
  if (partsshopbuy) image(partsshopbuy, 1564, 247, 397, 365);
  if (paintshopbuy) image(paintshopbuy, 1564, 649, 396, 363);
  if (bodyshopbuy) image(bodyshopbuy, 1566, 1035, 376, 303);
  if (wheelshopbuy) image(wheelshopbuy, 1563, 1358, 375, 284);
  if (cuplershopbuy) image(cuplershopbuy, 1563, 1685, 372, 284);

  // Display whole number of cookies (prevents 0.30000000004 decimals)
  textAlign(CENTER, CENTER);
  textSize(220);
  fill(0, 0, 0);
  text(Math.floor(numCookies), 306, 303);

  // Auto-clicker timer: adds (partsupgrade * 0.3) every 60 frames (~1 second)
  countTime++;
  if (countTime % 60 === 0) {
    numCookies = numCookies + (partsupgrade * 0.3);
  }
}

function mousePressed() {
  // Click locomotive
  if (mouseX > 0 && mouseX < 614 && mouseY > 752 && mouseY < 1362) {
    numCookies++;
  }

  // Buy parts shop upgrade (costs 10, gives +0.3 auto-cookies/sec)
  if (mouseX > 1564 && mouseX < 1959 && mouseY > 248 && mouseY < 614) {
    if (numCookies >= 10) {
      partsupgrade++;
      numCookies = numCookies - 10;
    }
  }
}