import { randomUUID } from "node:crypto";
import { getIssues, updateIssue } from "../config/database.js";
import ApiError from "../utils/ApiError.js";
import { readManagementNote, readStatus } from "../utils/validators/issue.validation.js";

export async function listIssues(req, res) {
  const issues = (await getIssues())
    .map(({ notes, ...summary }) => summary)
    .sort((a, b) => b.reported.localeCompare(a.reported) || b.id - a.id);
  res.json(issues);
}

export async function loadIssue(req, res, next, id) {
  req.issue = (await getIssues()).find(issue => String(issue.id) === id);
  if (!req.issue) throw new ApiError(404, "Issue not found.");
  next();
}

export function showIssue(req, res) {
  res.json(req.issue);
}

export async function changeStatus(req, res) {
  const status = readStatus(req.body);
  const updated = await updateIssue(req.issue.id, issue => {
    issue.status = status;
  });
  res.json(updated);
}

export async function addNote(req, res) {
  const body = readManagementNote(req.body);
  const updated = await updateIssue(req.issue.id, issue => {
    issue.notes.unshift({
      id: randomUUID(), issueId: issue.id, body, createdAt: new Date().toISOString(),
    });
  });
  res.status(201).json(updated);
}
