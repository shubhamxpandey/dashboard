import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ApiError from "../utils/ApiError.js";
import { JSONFile } from "lowdb/node";
import { createSampleIssues } from "../seeders/sampleIssues.js";

const filename = resolve(process.env.DATABASE_PATH ||
  fileURLToPath(new URL("../../data/operations.json", import.meta.url)));

const adapter = new JSONFile(filename);
let pendingWrite = Promise.resolve();

export async function openDatabase() {
  await mkdir(dirname(filename), { recursive: true });
  if (await adapter.read() === null) {
    await adapter.write({ issues: createSampleIssues() });
  }
}

async function readDatabase() {
  const documents = await adapter.read();
  if (!Array.isArray(documents?.issues)) {
    throw new Error("Invalid issues database: " + filename);
  }
  for (const issue of documents.issues) {
    issue.notes ??= [];
  }
  return documents;
}

export async function getIssues() {
  await pendingWrite;
  return (await readDatabase()).issues;
}

// Read inside the queue so each update includes the latest saved edits.
export function updateIssue(id, applyChange) {
  const write = pendingWrite.then(async () => {
    const documents = await readDatabase();
    const issue = documents.issues.find(record => record.id === id);
    if (!issue) throw new ApiError(404, "Issue not found.");
    applyChange(issue);
    await adapter.write(documents);
    return issue;
  });
  pendingWrite = write.catch(() => {});
  return write;
}
