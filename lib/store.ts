
import fs from "node:fs/promises";
import path from "node:path";

export type MarketSnapshot = {
  timestamp: string;
  AKT: {
    price: number | null;
    volume24h: number | null;
  };
  RENDER: {
    price: number | null;
    volume24h: number | null;
  };
};

const DATA_DIR = path.join(process.cwd(), "data");
const HISTORY_FILE = path.join(DATA_DIR, "market-history.json");

// Keep only the latest 10,000 snapshots
const MAX_HISTORY_RECORDS = 10_000;

export async function saveSnapshot(snapshot: MarketSnapshot) {
  await fs.mkdir(DATA_DIR, { recursive: true });

  let history: MarketSnapshot[] = [];

  try {
    const file = await fs.readFile(HISTORY_FILE, "utf-8");
    history = JSON.parse(file) as MarketSnapshot[];
  } catch (error) {
    const isMissingFile =
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT";

    if (!isMissingFile) {
      throw error;
    }
  }

  history.push(snapshot);

  // Remove the oldest records if we exceed the limit
  if (history.length > MAX_HISTORY_RECORDS) {
    history = history.slice(-MAX_HISTORY_RECORDS);
  }

  await fs.writeFile(
    HISTORY_FILE,
    JSON.stringify(history, null, 2),
    "utf-8"
  );

  return history.length;
}

export async function getHistory() {
  try {
    const file = await fs.readFile(HISTORY_FILE, "utf-8");
    return JSON.parse(file) as MarketSnapshot[];
  } catch (error) {
    const isMissingFile =
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT";

    if (isMissingFile) {
      return [];
    }

    throw error;
  }
}
