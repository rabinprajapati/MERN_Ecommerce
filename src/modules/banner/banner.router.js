const router = require("express").Router();

router.post("", (req, res) => {
  res.json({
    result: "banner created",
    message: "banner created successfully",
    meta: null,
  });
});
router.get("/:id", (req, res) => {
  let id = req.params.id;
  res.json({
    result: "fetch banner detail of id:" + id,
    message: "fetch banner detail",
    meta: null,
  });
});

router.put("/:id", (req, res) => {
  let banner = req.params.id;
  res.json({
    result: "updated banner:" + banner,
    message: "banner updated",
    meta: null,
  });
});
router.delete("/:id", (req, res) => {
  let id = req.params.id;
  res.json({
    result: "deleted banner of id:" + id,
    message: "banner deleted",
    meta: null,
  });
});
router.get("/", (req, res) => {
  res.json({
    result: "fetch all banner ",
    message: "fetch all banner ",
    meta: null,
  });
});

module.exports = router;
