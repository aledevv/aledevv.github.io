// Day or night where the visitor is, without asking for their position: the time zone gives the
// longitude and the hemisphere, the date gives the height of the sun. Right to within an hour
// in most places.
// Self-contained on purpose: its source also runs in the page before the first paint.
export function sun(now: number) {
  const date = new Date(now);
  const year = date.getFullYear();
  const january = -new Date(year, 0, 1).getTimezoneOffset(); // minutes east of Greenwich
  const july = -new Date(year, 6, 1).getTimezoneOffset();
  const standard = Math.min(january, july);
  // Places that change the clocks are far from the equator
  const latitude = ((january === july ? 25 : january > july ? -40 : 45) * Math.PI) / 180;
  for (let day = -1; ; day++) {
    const midnight = Date.UTC(year, date.getMonth(), date.getDate() + day);
    const n = (midnight - Date.UTC(year, 0, 0)) / 864e5; // day of the year
    const tilt = -0.4091 * Math.cos((2 * Math.PI * (n + 10)) / 365);
    const b = (2 * Math.PI * (n - 81)) / 364;
    const equationOfTime = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
    const noon = midnight + (720 - standard - equationOfTime) * 6e4;
    const cosine = (-0.01454 - Math.sin(latitude) * Math.sin(tilt)) / (Math.cos(latitude) * Math.cos(tilt));
    const half = (Math.acos(cosine) / Math.PI) * 432e5;
    if (now < noon - half) return { night: true, until: noon - half };
    if (now < noon + half) return { night: false, until: noon + half };
  }
}

// The theme button wins until the next sunrise or sunset
export const CHOICE_ENDS = "theme-choice-ends";

/** Runs before next-themes reads the saved theme, so the page never flashes. */
export const sunScript = `try{if(!(+localStorage.getItem("${CHOICE_ENDS}")>Date.now()))localStorage.setItem("theme",(${sun.toString()})(Date.now()).night?"dark":"light")}catch(e){}`;
