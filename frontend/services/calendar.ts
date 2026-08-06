import { calendar } from "../data/calendar";

export function getNextRace() {
  const today = new Date();

  return (
    calendar.find((race) => new Date(race.start) >= today) ??
    calendar[calendar.length - 1]
  );
}