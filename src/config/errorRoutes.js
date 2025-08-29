const router = require("express").Router();

router.use((req, res, next) => {
  next({ code: 404, message: "Route Not Found" });
});
//error handler
router.use((error, req, res, next) => {
  // res.status(202).json({ result: "abc", message: "message", meta: null });

  const code = error.code ?? 500;
  const message = error.message ?? "serverrr error";
  res.status(code).json({ result: error, message: message, meta: null });
});

module.exports = router;
