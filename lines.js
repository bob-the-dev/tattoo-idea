var stepSize = 0;
var isLast = false;
var step = 1;
var aspect = 1;
var baseW = 1;
var nW = 1;

function setup() {
  aspect = 144 / 160;
  createCanvas(400, 400 / aspect, {
    alpha: false,
    colorspace: "srgb",
  });
}

const logic = () => {
  randomSeed();
  noiseSeed();
  let baseWidth = width * 0.4;
  stepSize = 3;
  baseW = baseWidth / stepSize;
  console.log({ baseW });
  background(color(255, 255, 255));

  stroke("black");
  //  aspect = random(0.75, 1.25);
  let baseH = baseW * aspect;

  nW = baseW;
  let nH = baseH;
  console.log({ nW, nH });
  // const scale = { x: random(2.5, 5.5), y: random(2.5, 5.5) };
  const scale = { x: 4, y: 4 / aspect };

  strokeWeight(3);
  step = baseW / 7;

  console.log({ step });
  let i = floor(random(0, 4));
  // i = 1;
  let prev = new Vector(0, 0);
  push();
  translate(width / 2 - baseWidth / 2, height / 2 - (baseWidth * aspect) / 2);
  while (nW >= 1) {
    console.log("new box", nW);
    let x;
    let y;
    let color = "white";
    let d = i % 4;

    d = floor(random(0, 4));
    switch (d) {
      case 0:
        color = "red";
        if (i === 0) {
          x = prev.x;
          y = prev.y;

          break;
        }
        x = prev.x + 1 * step * stepSize;
        y = prev.y + 1 * step * stepSize;
        break;
      case 1:
        x = prev.x + 3 * step * stepSize;
        y = prev.y + 3 * step * stepSize;
        color = "green";
        break;
      case 2:
        x = prev.x + 3 * step * stepSize;
        y = prev.y + 1 * step * stepSize;
        color = "blue";
        break;
      case 3:
        x = prev.x + 1 * step * stepSize;
        y = prev.y + 3 * step * stepSize;
        color = "black";
        break;
    }
    prev = new Vector(x, y);

    if (nW - step <= 1) {
      console.log(isLast);
      isLast = true;
    }
    if (x >= 0 && y >= 0) {
      drawBox(nW, nH, new Vector(x / scale.x, y / scale.y), i, isLast);
    }

    nW -= step;
    nH -= step * aspect;

    i++;
  }

  pop();
  // filter(BLUR, 0.25);

  // var image = new Image();
  // image.id = "pic";
  // image.name = (random() + 1).toString(36).substring(7);
  // image.innerText = image.name;

  // image.src = canvas.toDataURL();

  // const container = document.getElementById("image_for_crop");
  // container.appendChild(image);
  // const link = document.createElement("a");
  // const linkText = document.createTextNode("Download");
  // link.href = image.src;
  // link.download = image.name;

  // container.appendChild(link);

  // link.appendChild(linkText);
};

function draw() {
  logic();
  noLoop();
}

const getNoise = (v) => {
  return map(noise(v / 150, 1), 0, 1, -5, 5);
};

function drawBox(nW, nH, sPos, i, isLast) {
  stroke("black");
  if (isLast) {
    fill("black");
    noStroke();
    return rect(sPos.x, sPos.y, nW * stepSize, nH * stepSize, 3);
  }
  beginShape();
  for (let x = stepSize * 3; x <= (nW - 3) * stepSize; x += 2) {
    const from = new Vector(sPos.x + x, sPos.y);
    const to = new Vector(sPos.x + (x + 1), sPos.y);

    vertex(from.x, from.y + getNoise(from.x), to.x, to.y + getNoise(from.x));
  }
  endShape();
  beginShape();

  for (let y = stepSize * 3; y <= (nH - 3) * stepSize; y += 2) {
    const from = new Vector(sPos.x, sPos.y + y);
    const to = new Vector(sPos.x, sPos.y + (y + 1));
    vertex(
      from.x + getNoise(from.y) / 2,
      from.y,
      to.x + getNoise(from.x) / 2,
      to.y
    );
  }
  endShape();
  beginShape();

  // line(sPos.x, sPos.y, sPos.x, sPos.y + nH * stepSize);
  for (let x = stepSize * 3; x <= (nW - 3) * stepSize; x += 2) {
    const from = new Vector(sPos.x + x, sPos.y + nH * stepSize);
    const to = new Vector(sPos.x + (x + 1), sPos.y + nH * stepSize);

    vertex(from.x, from.y + getNoise(from.x), to.x, to.y + getNoise(from.x));
  }
  endShape();
  beginShape();

  for (let y = stepSize * 3; y <= (nH - 3) * stepSize; y += 2) {
    const from = new Vector(sPos.x + nW * stepSize, sPos.y + y);
    const to = new Vector(sPos.x + nW * stepSize, sPos.y + (y + 1));
    vertex(
      from.x + getNoise(from.y) / 2,
      from.y,
      to.x + getNoise(from.x) / 2,
      to.y
    );
  }
  endShape();
}

function mouseClicked() {
  step = baseW / 6;
  nW = baseW;
  isLast = false;
  console.log({ nW, step, baseW, stepSize });
  clear();
  loop();
}
