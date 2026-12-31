/** Small flat drawings for the awards, on a paper of 200 x 150. Only the filled part matters: it becomes points of light. */
type Draw = (c: CanvasRenderingContext2D) => void;

const { sin, cos, PI } = Math;

function star(c: CanvasRenderingContext2D, x: number, y: number, inner: number, outer: number) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = -PI / 2 + (i * PI) / 5;
    c.lineTo(x + cos(a) * r, y + sin(a) * r);
  }
  c.fill();
}

const cup: Draw = (c) => {
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(66, 26);
  c.lineTo(134, 26);
  c.bezierCurveTo(134, 72, 120, 88, 100, 92);
  c.bezierCurveTo(80, 88, 66, 72, 66, 26);
  c.fill();
  c.beginPath();
  c.arc(62, 46, 16, 1.2, 5.1);
  c.stroke();
  c.beginPath();
  c.arc(138, 46, 16, -1.9, 1.9);
  c.stroke();
  c.fillRect(95, 90, 10, 24);
  c.fillRect(76, 114, 48, 9);
  c.fillRect(68, 125, 64, 9);
};

/** The cup of the first place. */
const firstCup: Draw = (c) => {
  cup(c);
  c.globalCompositeOperation = "destination-out";
  c.font = "900 44px sans-serif";
  c.textAlign = "center";
  c.fillText("1", 100, 73);
};

/** Two first places. */
const twoCups: Draw = (c) => {
  for (const x of [-6, 82]) {
    c.save();
    c.translate(x, 18);
    c.scale(0.76, 0.76);
    firstCup(c);
    c.restore();
  }
};

/** An airplane that climbs, with its way behind it. */
const plane: Draw = (c) => {
  c.lineWidth = 3.5;
  c.setLineDash([9, 9]);
  c.beginPath();
  c.moveTo(14, 128);
  c.quadraticCurveTo(52, 124, 78, 96);
  c.stroke();
  c.translate(118, 62);
  c.rotate(PI / 4);
  c.scale(5, 5);
  c.translate(-11.5, -12);
  c.fill(new Path2D("M21 16v-2l-8-5V3.5C13 2.7 12.3 2 11.5 2S10 2.7 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"));
};

/** Two letters P, one behind the other: it reminds of PayPal. */
const doubleP: Draw = (c) => {
  const letter = new Path2D("M0 100L17 0H56C84 0 94 20 87 42C80 64 60 69 40 69H29L23 100Z");
  c.translate(66, 14);
  c.save();
  c.translate(16, 21);
  c.fill(letter);
  c.restore();
  c.save();
  c.globalCompositeOperation = "destination-out";
  c.lineWidth = 9;
  c.fill(letter);
  c.stroke(letter);
  c.restore();
  c.fill(letter);
};

/** The face of a happy baby with one curl, between two stars. */
const baby: Draw = (c) => {
  const dot = (x: number, y: number, r: number) => {
    c.beginPath();
    c.arc(x, y, r, 0, 2 * PI);
    c.fill();
  };
  dot(100, 84, 46);
  dot(54, 87, 11);
  dot(146, 87, 11);
  c.lineCap = "round";
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(100, 40);
  c.bezierCurveTo(88, 14, 122, 8, 118, 24);
  c.bezierCurveTo(116, 32, 105, 29, 109, 21);
  c.stroke();
  for (const [x, y, r] of [[28, 38, 11], [172, 48, 8]]) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const [a, q] = [(i * PI) / 5 - PI / 2, i % 2 ? r * 0.45 : r];
      c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    c.fill();
  }
  c.globalCompositeOperation = "destination-out";
  for (const x of [81, 119]) {
    c.beginPath();
    c.arc(x, 82, 8, PI, 2 * PI);
    c.stroke();
  }
  c.beginPath();
  c.arc(100, 94, 16, 0, PI);
  c.closePath();
  c.fill();
};

/** A small "a" above a smile that is an arrow: it reminds of Amazon. */
const smile: Draw = (c) => {
  c.font = "bold 124px Arial, Helvetica, sans-serif";
  c.textAlign = "center";
  c.fillText("a", 98, 92);
  // The smile: thin at the left end, thick in the middle.
  c.beginPath();
  c.moveTo(44, 101);
  c.quadraticCurveTo(96, 134, 143, 109);
  c.lineTo(147, 116);
  c.quadraticCurveTo(94, 148, 41, 106);
  c.closePath();
  c.fill();
  c.lineCap = c.lineJoin = "round";
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(133, 101);
  c.quadraticCurveTo(147, 97, 156, 101);
  c.quadraticCurveTo(156, 112, 148, 124);
  c.stroke();
};

/** A tilted oval with the name in it: it reminds of Samsung. */
const oval: Draw = (c) => {
  c.translate(100, 75);
  c.rotate(-0.16);
  c.beginPath();
  c.ellipse(0, 0, 91, 40, 0, 0, 2 * PI);
  c.fill();
  c.rotate(0.16);
  c.globalCompositeOperation = "destination-out";
  c.font = "bold 33px Arial, Helvetica, sans-serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("SAMSUNG", 0, 2, 152);
};

const starCup: Draw = (c) => {
  cup(c);
  c.globalCompositeOperation = "destination-out";
  star(c, 100, 54, 7, 17);
};

const medal: Draw = (c) => {
  for (const ribbon of [[72, 14, 92, 14, 108, 62, 92, 66], [128, 14, 108, 14, 94, 56, 110, 64]]) {
    c.beginPath();
    for (let i = 0; i < 8; i += 2) c.lineTo(ribbon[i], ribbon[i + 1]);
    c.fill();
  }
  c.lineWidth = 7;
  c.beginPath();
  c.arc(100, 98, 34, 0, 7);
  c.stroke();
  star(c, 100, 98, 9, 21);
};

/** A star between two branches of laurel. */
const laurel: Draw = (c) => {
  star(c, 100, 68, 13, 32);
  for (const side of [-1, 1])
    for (let i = 0; i < 8; i++) {
      const a = PI / 2 + side * (0.28 + i * 0.3);
      for (const [r, turn] of [[52, 0.75], [64, -0.55]]) {
        c.beginPath();
        c.ellipse(100 + cos(a) * r, 74 + sin(a) * r, 10.5, 4.2, a + side * (PI / 2 + turn), 0, 7);
        c.fill();
      }
    }
};

/** A graph where each point has the same number of lines: the task of Supercon 2016. */
const graph: Draw = (c) => {
  const n = 12;
  const dots = Array.from({ length: n }, (_, i): [number, number] => [100 + cos((i / n) * 2 * PI) * 62, 75 + sin((i / n) * 2 * PI) * 60]);
  c.lineWidth = 1.6;
  dots.forEach((dot, i) => {
    for (const step of [1, 5]) {
      c.beginPath();
      c.moveTo(...dot);
      c.lineTo(...dots[(i + step) % n]);
      c.stroke();
    }
    c.beginPath();
    c.arc(...dot, 6, 0, 7);
    c.fill();
  });
};

const ranks: Draw = (c) => {
  c.fillRect(74, 58, 52, 76);
  c.fillRect(20, 84, 50, 50);
  c.fillRect(130, 100, 50, 34);
  c.font = "800 34px sans-serif";
  c.textAlign = "center";
  c.fillText("6", 100, 50);
  c.fillText("7", 45, 76);
  c.fillText("8", 155, 92);
};

const code: Draw = (c) => {
  c.lineWidth = 9;
  c.lineJoin = "round";
  c.beginPath();
  c.moveTo(62, 38);
  c.lineTo(26, 75);
  c.lineTo(62, 112);
  c.moveTo(138, 38);
  c.lineTo(174, 75);
  c.lineTo(138, 112);
  c.moveTo(114, 28);
  c.lineTo(86, 122);
  c.stroke();
};

const paper: Draw = (c) => {
  c.lineWidth = 4;
  c.strokeRect(58, 12, 84, 124);
  c.fillRect(70, 24, 44, 9);
  for (let i = 0; i < 8; i++) c.fillRect(70, 48 + i * 10, i % 4 === 3 ? 36 : 60, 3.5);
};

export const drawings = { firstCup, twoCups, plane, doubleP, smile, oval, baby, starCup, medal, laurel, graph, ranks, code, paper };
export type DrawingName = keyof typeof drawings;
