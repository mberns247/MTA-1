/** Seconds between automatic refreshes, by the clock of the device showing the board. */
export function refreshSecondsAt(now: Date): number {
  const hour = now.getHours();
  const day = now.getDay();
  if (hour < 7 || hour >= 21) return 60; // 9 PM to 7 AM, every day
  if (day >= 1 && day <= 5 && hour < 9) return 15; // weekdays, 7 to 9 AM
  return 30;
}
