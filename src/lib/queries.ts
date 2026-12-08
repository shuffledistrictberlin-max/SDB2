import { classes } from "./catalog";
import { readDb } from "./db";

export async function seatsLeft(): Promise<Record<string, number>> {
  const db = await readDb();
  const map: Record<string, number> = {};
  for (const danceClass of classes) {
    if (typeof danceClass.capacity !== "number") continue;
    const taken = db.bookings.filter((b) => b.classId === danceClass.id).length;
    map[danceClass.id] = Math.max(0, danceClass.capacity - taken);
  }
  return map;
}
