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
let bodyshopprice;
let partsshopprice;
let paintshopprice;
let wheelshopprice;
let cuplershopprice;
let partsupgradeactive
let bodyshopactive
let paintshopactive
let wheelshopactive
let cuplershopactive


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
  bodyshopprice = 12000;
  partsshopprice = 2500;
  paintshopprice = 500;
  wheelshopprice = 100;
  cuplershopprice = 15;
  partsupgradeactive = await loadImage("parts.png")
  bodyshopactive = await loadImage("Body Shop.png")
  cuplershopactive = await loadImage("Coupler Shop.png")
  paintshopactive = await loadImage("paint shop.png")
  wheelshopactive = await loadImage("wheel shop.png")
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
  textSize(35);
  text(round(partsshopprice), 1510, 430);
  text(round(bodyshopprice), 1510, 830);
  text(round(paintshopprice), 1510, 1185);
  text(round(wheelshopprice), 1510, 1500);
  text(round(cuplershopprice), 1510, 1825);

  countTime++;
  if (countTime % 60 === 0) {
    numCookies = numCookies + (cuplerupgrade * 1) + (wheelupgrade * 8) + (paintupgrade * 45) + (partsupgrade * 260) + (bodyupgrade * 1500);
  }

  displayupgrade1()
  displayupgrade2()
  displayupgrade3()
  displayupgrade4()
  displayupgrade5()
}

function mousePressed() {
  console.log("X: " + mouseX + " | Y: " + mouseY);

  if (mouseX > 0 && mouseX < 614 && mouseY > 752 && mouseY < 1362) {
    numCookies++;
  }

  if (mouseX > 1564 && mouseX < 1959 && mouseY > 248 && mouseY < 614) { // parts shop
    if (numCookies >= round(partsshopprice)) {
      partsupgrade++;
      numCookies = numCookies - round(partsshopprice);
      partsshopprice = partsshopprice * 1.22;
    }
  }

  if (mouseX > 1564 && mouseX < 1959 && mouseY > 649 && mouseY < 1012) { // body shop 
    if (numCookies >= round(bodyshopprice)) {
      bodyupgrade++;
      numCookies = numCookies - round(bodyshopprice);
      bodyshopprice = bodyshopprice * 1.25;
    }
  }

  if (mouseX > 1566 && mouseX < 1942 && mouseY > 1035 && mouseY < 1338) { // paint shop
    if (numCookies >= round(paintshopprice)) {
      paintupgrade++;
      numCookies = numCookies - round(paintshopprice);
      paintshopprice = paintshopprice * 1.20;
    }
  }

  if (mouseX > 1563 && mouseX < 1938 && mouseY > 1358 && mouseY < 1642) { // wheel shop
    if (numCookies >= round(wheelshopprice)) {
      wheelupgrade++;
      numCookies = numCookies - round(wheelshopprice);
      wheelshopprice = wheelshopprice * 1.18;
    }
  }

  if (mouseX > 1563 && mouseX < 1935 && mouseY > 1685 && mouseY < 1969) { // cupler shop
    if (numCookies >= round(cuplershopprice)) {
      cuplerupgrade++;
      numCookies = numCookies - round(cuplershopprice);
      cuplershopprice = cuplershopprice * 1.15;
    }
  }
}

function displayupgrade1() {
  var YValue = 0;
  var collumnumber = 0;

  for (var i = 0; i < partsupgrade && i < 9; i++) {
    if (i < 3) {
      YValue = 245;
    } else if (i < 6) {
      YValue = 345;
    } else if (i < 9) {
      YValue = 445;
    }

    if (i % 3 === 0) {
      collumnumber = 0;
    }

    if (partsupgradeactive) {
      image(partsupgradeactive, 612 + (collumnumber * 270), YValue, 260, 90);
    }
    collumnumber++;
  }
}

function displayupgrade2() {
  var YValue = 0;
  var collumnumber = 0;

  for (var i = 0; i < bodyupgrade && i < 9; i++) {
    if (i < 3) {
      YValue = 593;
    } else if (i < 6) {
      YValue = 693;
    } else if (i < 9) {
      YValue = 793;
    }

    if (i % 3 === 0) {
      collumnumber = 0;
    }

    if (bodyshopactive) {
      image(bodyshopactive, 612 + (collumnumber * 270), YValue, 260, 90);
    }
    collumnumber++;
  }
}

function displayupgrade3() {
  var YValue = 0;
  var collumnumber = 0;

  for (var i = 0; i < paintupgrade && i < 9; i++) {
    if (i < 3) {
      YValue = 941;
    } else if (i < 6) {
      YValue = 1041;
    } else if (i < 9) {
      YValue = 1141;
    }

    if (i % 3 === 0) {
      collumnumber = 0;
    }

    if (paintshopactive) {
      image(paintshopactive, 612 + (collumnumber * 270), YValue, 260, 90);
    }
    collumnumber++;
  }
}

function displayupgrade4() {
  var YValue = 0;
  var collumnumber = 0;

  for (var i = 0; i < wheelupgrade && i < 9; i++) {
    if (i < 3) {
      YValue = 1289;
    } else if (i < 6) {
      YValue = 1389;
    } else if (i < 9) {
      YValue = 1489;
    }

    if (i % 3 === 0) {
      collumnumber = 0;
    }

    if (wheelshopactive) {
      image(wheelshopactive, 612 + (collumnumber * 270), YValue, 260, 90);
    }
    collumnumber++;
  }
}

function displayupgrade5() {
  var YValue = 0;
  var collumnumber = 0;

  for (var i = 0; i < cuplerupgrade && i < 9; i++) {
    if (i < 3) {
      YValue = 1637;
    } else if (i < 6) {
      YValue = 1737;
    } else if (i < 9) {
      YValue = 1837;
    }

    if (i % 3 === 0) {
      collumnumber = 0;
    }

    if (cuplershopactive) {
      image(cuplershopactive, 612 + (collumnumber * 270), YValue, 260, 90);
    }
    collumnumber++;
  }
}