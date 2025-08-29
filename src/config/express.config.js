const express = require("express");
const app = express();
const errorRoutes = require("./errorRoutes");

require("./db.config");
//bodyparser
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
const router = require("../routes/router");

app.use("/api/v1/", router);

app.use(errorRoutes);
app.use((error, req, res, next) => {
  // res.status(202).json({ result: "abc", message: "message", meta: null });

  const code = error.code ?? 500;
  const message = error.message ?? "serverrr error";
  res.status(code).json({ result: error, message: message, meta: null });
});
module.exports = app;
