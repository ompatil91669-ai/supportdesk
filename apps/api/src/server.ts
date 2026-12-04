import app from "./app";
import { env } from "./config/env";

const server = app.listen(env.PORT, () => {
  console.log(`SupportDesk API running on port ${env.PORT}`);
});

const shutdown = () => {
  server.close(() => {
    console.log("API server stopped.");
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
