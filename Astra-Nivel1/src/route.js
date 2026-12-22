// The avenue is measured in metres; north is negative z.
// One set of bounds feeds the camera, minimap, picking and simulation.
export const MAP = Object.freeze({
  left: -11.45, right: 11.45, south: 101, start: 93,
  market: 69, bandstand: 36, radius: 4.35,
  barrier: -13, trigger: -8.7, plaza: -42, centre: -49, north: -56, half: 10.4,
  crossings: [79, 16, -29], mural: 54, stand: 55
});
export const RULES = Object.freeze({
  goal: 10, hold: 8, limit: 360, dt: 1 / 30, talk: 4.4, music: 7.8, version: 2,
  opening: 3.2, coda: 9.2, musicLimit: 16
});
export const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const inSquare = a => a.z <= MAP.plaza && a.z >= MAP.north && Math.abs(a.x) <= MAP.half;
export const leader = s => s.people[s.controlled];
export const followers = s => s.people.filter(a => a.joined);
export const crowdIn = s => s.people.filter(a => a.joined && inSquare(a));
export const standing = s => s.people.filter(a => a.joined && a.mode === 'protest' && a.v < .28 && inSquare(a));
export const phase = s => s.farthest <= -34 ? 3 : s.farthest <= 13 ? 2 : s.farthest <= 80 ? 1 : 0;
export const atMarket = s => leader(s).z >= 24 && leader(s).z <= MAP.market;
export const busy = s => s.event || s.cinematic || s.over || s.opening > 0;
export const crossed = s => !!s.route && s.opening <= 0;
export const lineZ = s => crossed(s) ? MAP.north : MAP.barrier + 1.65;
export const angleToward = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * clamp(t, 0, 1);

export function journal(s, text, kind = 'info'){
  s.news.unshift({id:++s.stamp, time:s.time, text, kind});
  if(s.news.length > 22) s.news.length = 22;
}

// All displacement, including separation and walls, happens before finishGait.
// A person pushing into an obstruction must never keep running in place.
export function beginGait(p){
  p.beforeX = p.x;
  p.beforeZ = p.z;
  p.intent = false;
}

export function finishGait(p, dt){
  const dx = p.x - p.beforeX, dz = p.z - p.beforeZ;
  const travelled = Math.hypot(dx, dz);
  const observed = dt > 0 ? Math.min(5.5, travelled / dt) : 0;
  p.v = observed > .11 ? observed : 0;
  const target = p.intent && p.v > .18 ? clamp((p.v - .18) / 1.36, 0, 1) : 0;
  p.gait += (target - p.gait) * (1 - Math.exp(-dt * (target ? 12 : 19)));
  if(p.gait < .003) p.gait = 0;
  if(target){
    // 2.45 metres per complete stride; 1.95 cycles/s even under severe crowd pressure.
    p.walk = (p.walk + Math.min(travelled * 2.56, 12.25 * dt)) % (Math.PI * 2);
    p.angle = angleToward(p.angle, Math.atan2(dx, -dz), 10 * dt);
  }
}

export function constrain(p, minZ){
  p.z = clamp(p.z, minZ, MAP.south);
  p.x = clamp(p.x, MAP.left, MAP.right);
  const dz = p.z - MAP.bandstand, r = Math.hypot(p.x, dz);
  if(r < MAP.radius){
    const norm = r || 1;
    p.x = r ? p.x * MAP.radius / norm : MAP.radius;
    p.z = MAP.bandstand + dz * MAP.radius / norm;
  }
}

// Steering around the central bandstand, not a second set of scripted routes.
export function move(p, x, z, speed, dt, minZ){
  const inApproach = Math.abs(p.z - MAP.bandstand) < 10;
  const crossesKiosk = (z - MAP.bandstand) * (p.z - MAP.bandstand) <= 0;
  if(inApproach && Math.abs(p.x) < MAP.radius + .8 && crossesKiosk){
    if(!p.side || Math.abs(p.x) > .85) p.side = p.x >= 0 ? 1 : -1;
    const pass = Math.abs(x) > MAP.radius && Math.abs(p.z - MAP.bandstand)>6 ? Math.sign(x) : p.side;
    x = pass * (MAP.radius + 1.65);
    z = MAP.bandstand;
  }
  const dx = x - p.x, dz = z - p.z, distance = Math.hypot(dx, dz);
  const delta = Math.min(speed * dt, distance) / (distance || 1);
  p.intent = distance > .025;
  p.x += dx * delta;
  p.z += dz * delta;
  constrain(p, minZ);
}

export function go(p, speed, dt, minZ){
  move(p, p.target.x, p.target.z, speed, dt, minZ);
  if(dist(p, p.target) < .24){
    p.target = null;
    p.mode = p.mode === 'jog' ? 'protest' : (p.resume || 'follow');
  }
}

// Uniform-grid local separation. Only the eight neighbouring cells can overlap.
export function separate(people, hero, minZ){
  const bins = new Map(), cell = 1.1;
  for(const b of people){
    const x = Math.floor(b.x / cell), z = Math.floor(b.z / cell);
    for(let i = -1; i <= 1; i++) for(let j = -1; j <= 1; j++){
      const list = bins.get((x + i) * 512 + z + j);
      if(!list) continue;
      for(const a of list){
        const dx = b.x - a.x, dz = b.z - a.z, square = dx * dx + dz * dz;
        if(square > .85 * .85 || square < .0000001) continue;
        const d = Math.sqrt(square), f = (.85 - d) / d * .48;
        if(a !== hero){ a.x -= dx * f; a.z -= dz * f; }
        if(b !== hero){ b.x += dx * f; b.z += dz * f; }
      }
    }
    const key = x * 512 + z;
    if(!bins.has(key)) bins.set(key, []);
    bins.get(key).push(b);
  }
  for(const p of people){
    // Residents on the far side of the cordon can walk there before the march.
    constrain(p, p.joined ? minZ : MAP.north);
  }
}