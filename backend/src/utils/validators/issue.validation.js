import ApiError from "../ApiError.js";

const issueStatuses = ["New", "In Progress", "Resolved"];

export function readStatus(payload) {
  if (!issueStatuses.includes(payload?.status)) {
    throw new ApiError(400, "Choose a valid status.");
  }
  return payload.status;
}

export function readManagementNote(payload) {
  const body = typeof payload?.body === "string" ? payload.body.trim() : "";
  if (!body || body.length > 500) {
    throw new ApiError(400, "Enter a note between 1 and 500 characters.");
  }
  return body;
}
