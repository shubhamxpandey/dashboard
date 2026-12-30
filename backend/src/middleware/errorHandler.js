import ApiError from "../utils/ApiError.js";

export function routeNotFound(req, res, next) {
  next(new ApiError(404, "API route not found."));
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  let status = 500;
  let message = "Unable to complete the request.";
  if (error instanceof ApiError) {
    status = error.status;
    message = error.message;
  } else if (error.type === "entity.parse.failed") {
    status = 400;
    message = "Request body must contain valid JSON.";
  } else if (error.status >= 400 && error.status < 500) {
    status = error.status;
    message = status === 413 ? "Request body is too large." : "Invalid request.";
  } else {
    console.error(req.method, req.path, error);
  }

  res.status(status).json({ error: message });
}
