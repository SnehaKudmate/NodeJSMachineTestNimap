const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const routeController = require("./routes/mainRoute");
const errorMiddleware = require("./middleware/errorMiddleware");
const limiter = require("./middleware/rateLimiter");
const cors = require("cors");
const app = express();

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

app.use(express.json());
// app.use(limiter);
app.use("/api/v1", routeController);

app.use(errorMiddleware);

app.listen(PORT, async () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
