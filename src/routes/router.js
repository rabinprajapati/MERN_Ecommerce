const express = require("express");
const app = express();

const authRouter = require("../modules/auth/auth.router");
app.use("/auth/", authRouter);
const userRouter = require("../modules/user/user.router");
app.use("/user/", userRouter);
const bannerRouter = require("../modules/banner/banner.router");
app.use("/banner/", bannerRouter);

app.use("/abc", (req, res) => {
  res.status(204).json({
    result: "hello",
    message: "notification",
    meta: null,
  });
});

//login check
app.use((req, res, next) => {
  let success = true;
  if (success) {
    let user = { id: 123, name: "rabin", role: "admin" };
    req.authUser = user;
    next();
  } else {
    res
      .status(401)
      .json({ result: "login fail", message: "login first", meta: null });
  }
});
app.get("/data", (req, res) => {
  let data = { name: "rabin", address: "thimi" };
  let secret = req.authUser.id;
  res.json({
    result: data,
    message: "data id:" + secret,
    meta: null,
  });
});

module.exports = app;
