import { requestJson } from "../../../shared/api/requestJson";

export function requestIssues(path = "", method = "GET", payload) {
  return requestJson("/issues" + path, method, payload);
}
