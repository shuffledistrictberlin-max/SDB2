import { promises as fs } from "node:fs";
import path from "node:path";
import type { Database } from "./types";

const DB_PATH = path.join(process.cwd(), "data", "store.json");
const empty: Database = {
  users: [],
  bookings: [],
  enrollments: [],
  orders: [],
  feedback: [],
  messages: [],
};

let cache: Database | null = null;
let queue: Promise<unknown> = Promise.resolve();

async function load(): Promise<Database> {
  if (cache) return cache;
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    cache = { ...empty, ...(JSON.parse(raw) as Database) };
  } catch {
    cache = structuredClone(empty);
    await persist(cache);
  }
  return cache;
}

async function persist(db: Database) {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

export async function readDb(): Promise<Database> {
  return load();
}

/** Read-modify-write with a simple in-process queue so concurrent actions don't clobber each other. */
export async function updateDb<T>(fn: (db: Database) => T | Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const db = await load();
    const result = await fn(db);
    await persist(db);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

export const newId = (prefix: string) =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export async function orderNumber(): Promise<string> {
  const db = await readDb();
  const n = db.orders.length + 1;
  return `SD-${new Date().getFullYear()}-${String(n).padStart(4, "0")}`;
}
