import app from "./app";
import { processRetries } from "./workers/retry.worker";

const port = process.env.PORT || 4001;

app.listen(port, () => {
  console.log(`🚀 Notify Plus running on port ${port}`);
});


setInterval(() => {
  processRetries();
}, 60 * 1000);