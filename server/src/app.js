const express = require("express");
const cors = require("cors");
const { errorHandler } = require("./middlewares/error.middleware");
const { responseHandler } = require("./middlewares/response.middleware");

const app = express();
app.use(responseHandler);
app.use(cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true
}));

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

// Routes Import
const indexRouter = require("./routes/index");

// Routes Declaration
app.use("/api/v1", indexRouter);

// Global Error Handler (should be the last middleware)
app.use(errorHandler);

module.exports = app;
