// The study time left today, for the end of a step in the Mega Story.
import { dayLine, megaDay } from './common.js';

/** On a short day ("5 minutes today") the line still shows what is left of the whole day, not of the 5 minutes. */
async function wholeDay() {
  const day = await megaDay();
  const { mini, full, total, left } = day?.ep || {};
  return mini && full ? { ...day, left: Math.max(0, Math.round(full - (total - left))) } : day;
}

/** ready = false: only keeps the place, because the finished step isn't in the study log yet. */
export const dayLeft = (ready = true) => dayLine(ready ? wholeDay() : null);
