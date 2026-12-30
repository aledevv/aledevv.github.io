// A climbing plant seen from the side, grown one step at a time by the rules real shoots follow:
// - every shoot grows only at its tip, and leaves appear at the nodes, one by one;
// - each leaf turns 137.5 degrees around the stem from the one before (phyllotaxis);
// - side shoots are born in the axil of a leaf, and wait until the tip is far enough to stop
//   holding them back (apical dominance); the ones in the shade of other shoots never open;
// - a side shoot is weaker than its parent: shorter, with closer and smaller leaves;
// - tips bend down under their own weight, wander a little, and lift again at the end;
// - a stem thickens with the number of leaves it feeds (the pipe model, from Leonardo's rule).
export type Point = { x: number; y: number };
export type Segment = Point & { parent: number; toX: number; toY: number; feeds: number };
export type Leaf = Point & {
  angle: number;
  length: number;
  width: number; // narrower when the leaf is seen from the side
  bend: number;
  hue: number;
  born: number;
};

type Shoot = Point & {
  id: number;
  order: number; // 0 is the main stem
  angle: number; // 0 points right, a quarter turn points down
  drift: number;
  vigour: number;
  grown: number;
  reach: number; // px this shoot will grow
  toNode: number; // px to the next node
  nodes: number;
  turn: number; // where the leaves are around the stem
  last: number; // its latest segment
};
type Bud = { shoot: Shoot; opens: number };

export const LEAF_STEPS = 34; // steps a leaf takes to open
const GOLDEN_ANGLE = (137.5 * Math.PI) / 180;
const DOWN = Math.PI / 2;
const CELL = 13; // px of the grid that tells where it is crowded
const NODE_GAP = [0, 25, 20, 16];
const LEAF_LENGTH = [0, 22, 18, 14];
const BUD_CHANCE = [1, 0.5, 0.2, 0];

const random = (min: number, max: number) => min + Math.random() * (max - min);
/** Mostly average values, seldom extreme ones. */
const natural = (mean: number, spread: number) => mean + spread * (Math.random() + Math.random() + Math.random() - 1.5);

export function plant(width: number, height: number, showStem: boolean) {
  const segments: Segment[] = [];
  const leaves: Leaf[] = [];
  const crowd = new Map<string, number>(); // cell -> the shoot that got there first
  const cell = (x: number, y: number) => `${Math.floor(x / CELL)},${Math.floor(y / CELL)}`;
  const stemY = showStem ? 10 : -14;
  const left = -height * 0.7;
  let ids = 0;
  let now = 0;
  let buds: Bud[] = [];
  let shoots: Shoot[] = [{
    id: ids++, order: 0, x: left, y: stemY, angle: 0, drift: 0, vigour: 1, grown: 0, reach: Infinity,
    toNode: random(10, 50), nodes: 0, turn: random(0, 6), last: -1,
  }];

  function addLeaf(s: Shoot, angle: number, facing: number, size: number) {
    leaves.push({
      x: s.x, y: s.y, angle,
      length: size * (0.72 + 0.28 * facing),
      width: 0.24 + 0.16 * Math.random() * facing + 0.1 * (1 - facing),
      bend: random(-0.16, 0.16),
      hue: random(138, 182), // from green to aqua
      born: now + 1,
    });
    for (let i = s.last; i >= 0; i = segments[i].parent) segments[i].feeds++;
  }

  function node(s: Shoot) {
    s.turn += GOLDEN_ANGLE + random(-0.2, 0.2);
    s.nodes++;
    const lateral = Math.sin(s.turn); // the side the leaf points to, and how much
    const side = lateral < 0 ? -1 : 1;
    const done = s.grown / s.reach;
    if (s.order > 0) {
      const size = LEAF_LENGTH[s.order] * (0.75 + 0.35 * s.vigour) * (1 - 0.4 * done) * natural(1, 0.22);
      addLeaf(s, s.angle + side * (0.4 + 0.65 * Math.abs(lateral)), Math.abs(lateral), size);
    }
    // The main stem has buds only on the side that has light and room: below it
    const strong = s.order === 0 ? 1 : 1 - done;
    if (s.order < 3 && Math.random() < BUD_CHANCE[s.order] * strong && (s.order === 0 || s.nodes > 1)) {
      const vigour = s.order === 0 ? Math.max(0.3, natural(0.72, 0.5)) : s.vigour * random(0.45, 0.75);
      const reach = s.order === 0 ? vigour * height * 1.15 : (s.reach - s.grown) * random(0.4, 0.75);
      if (reach > 26) {
        buds.push({
          opens: now + Math.round(s.order === 0 ? random(2, 26) : random(13, 26) / s.vigour ** 0.5),
          shoot: {
            id: ids++, order: s.order + 1, x: s.x, y: s.y, drift: 0, vigour, grown: 0, reach,
            angle: s.angle + (s.order === 0 ? natural(1.05, 0.45) : side * random(0.55, 0.95)),
            toNode: random(9, 20), nodes: 0, turn: random(0, 6), last: s.last,
          },
        });
      }
    }
    s.toNode = s.order === 0
      ? random(34, 88) + (Math.random() < 0.2 ? random(20, 60) : 0)
      : NODE_GAP[s.order] * natural(1, 0.3) * (1 - 0.35 * done);
  }

  /** The first cell ahead already belongs to another shoot. */
  function shaded(s: Shoot, distance: number) {
    const owner = crowd.get(cell(s.x + Math.cos(s.angle) * distance, s.y + Math.sin(s.angle) * distance));
    return owner !== undefined && owner !== s.id;
  }

  /** Grows every tip once. Returns the index of the first new segment. */
  function step() {
    now++;
    const first = segments.length;
    buds = buds.filter(({ shoot, opens }) => {
      if (opens > now) return true;
      if (shoot.order === 1 || !(shaded(shoot, 20) || shaded(shoot, 34))) shoots.push(shoot);
      return false;
    });
    shoots = shoots.filter((s) => {
      const done = s.grown / s.reach;
      let speed: number;
      if (s.order === 0) {
        speed = 10;
        s.drift = s.drift * 0.93 + random(-0.012, 0.012);
        s.angle = s.angle * 0.94 + s.drift + (stemY - s.y) * 0.004;
      } else {
        // Fast in the middle of its life, slow when it starts and when it ends
        speed = (4.4 - 0.5 * s.order) * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(0.92, 0.15 + done * 0.85)));
        const weight = 0.007 * (1 + done) * (s.order === 1 ? 1 : 0.7);
        const lift = done > 0.7 ? 0.022 * Math.sign(Math.cos(s.angle) || 1) : 0;
        s.drift = s.drift * 0.88 + random(-0.022, 0.022);
        s.angle += (DOWN - s.angle) * weight * 2 + s.drift - lift;
      }
      const toX = s.x + Math.cos(s.angle) * speed;
      const toY = s.y + Math.sin(s.angle) * speed;
      s.last = segments.push({ parent: s.last, x: s.x, y: s.y, toX, toY, feeds: 0 }) - 1;
      s.x = toX;
      s.y = toY;
      s.grown += speed;
      s.toNode -= speed;
      if (!crowd.has(cell(toX, toY))) crowd.set(cell(toX, toY), s.id);
      if (s.toNode <= 0) node(s);
      const out = toX > width + 40 || toX < left - 40 || toY > height + 20;
      if (out) return false;
      if (s.grown >= s.reach || (s.order > 1 && s.grown > 24 && shaded(s, 16))) {
        addLeaf(s, s.angle, 0.8, LEAF_LENGTH[s.order] * 0.7); // the youngest leaf closes the tip
        return false;
      }
      return true;
    });
    return first;
  }

  return {
    segments,
    leaves,
    step,
    get now() { return now; },
    get done() { return !shoots.length && !buds.length && leaves.every((leaf) => now - leaf.born > LEAF_STEPS); },
  };
}
