import "dotenv/config";
import express from "express";
import cors from "cors";
import { routeNotFound, errorHandler } from "./middleware/errorHandler.js";
import issueRoutes from "./routes/issueRoutes.js";

import { openDatabase } from "./config/database.js";

await openDatabase();

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:3001" }));
app.use(express.json({ limit: "16kb" }));
app.use("/api/issues", issueRoutes);
app.use(routeNotFound);
app.use(errorHandler);

const port = process.env.PORT || 3002;
app.listen(port, process.env.HOST || "0.0.0.0", (error) => {
  if (error) {
    console.error("Unable to start the dashboard:", error.message);
    process.exit(1);
  }
  console.log("Issue API available at http://localhost:" + port);
});
