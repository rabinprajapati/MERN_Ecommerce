const router = require("express").Router();

router.post("", (req, res) => {
  res.json({
    result: "user created",
    message: "user created successfully",
    meta: null,
  });
});
router.get("/:id", (req, res) => {
  let id = req.params.id;
  res.json({
    result: "fetch user detail of id:" + id,
    message: "fetch user detail",
    meta: null,
  });
});

router.put("/:id", (req, res) => {
  let user = req.params.id;
  res.json({
    result: "updated user:" + user,
    message: "user updated",
    meta: null,
  });
});
router.delete("/:id", (req, res) => {
  let id = req.params.id;
  res.json({
    result: "deleted user of id:" + id,
    message: "user deleted",
    meta: null,
  });
});
router.get("/", (req, res) => {
  res.json({
    result: "fetch all user ",
    message: "fetch all user ",
    meta: null,
  });
});

module.exports = router;
