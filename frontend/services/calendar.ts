import { calendar } from "../data/calendar";

export function getNextRace() {
  const today = new Date();

  return calendar
    .filter((race) => new Date(`${race.end}T23:59:59`) >= today)
    .sort((a, b) => a.start.localeCompare(b.start))[0];
}
