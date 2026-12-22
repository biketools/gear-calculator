// Pure gearing math. No DOM access, so it can be tested and reused by other tools.

const MM_PER_INCH = 25.4;
const MM_PER_MILE = 1609344;
const MM_PER_KM = 1e6;

/** Gear inches for a chainring/cog pair. `circ` is tire circumference in mm. */
export function gearInches(circ, ring, cog) {
  return (circ / Math.PI / MM_PER_INCH) * (ring / cog);
}

/** Road speed for a chainring/cog pair at a given cadence (rpm). `unit` is 'mph' or 'km/h'. */
export function speed(circ, ring, cog, cadence, unit) {
  return (circ * (ring / cog) * cadence * 60) / (unit === 'mph' ? MM_PER_MILE : MM_PER_KM);
}

/** Total range as a percentage: highest gear divided by lowest gear. */
export function totalRange(circ, rings, cogs) {
  const gears = rings.flatMap((r) => cogs.map((c) => gearInches(circ, r, c)));
  return Math.round((Math.max(...gears) / Math.min(...gears)) * 100);
}

/** Derailleur capacity needed, in teeth: chainring spread plus cog spread. */
export function derailleurCapacity(rings, cogs) {
  return Math.max(...rings) - Math.min(...rings) + (Math.max(...cogs) - Math.min(...cogs));
}

/** Percentage jump from one cog to the next smaller cog (cogs sorted large to small). */
export function stepPercent(largerCog, smallerCog) {
  return Math.round((largerCog / smallerCog - 1) * 100);
}
