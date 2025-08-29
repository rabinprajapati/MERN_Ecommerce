const router = require("express").Router();
const authCheck = require("../../middlewares/auth.middleware");
const authCtrl = require("./auth.controller");
const {
  validator,
  paramsValidator,
} = require("../../middlewares/validator.middleware");
const { registerSchema, paramsSchema } = require("./auth.request");

router.post("/userRegister", validator(registerSchema), authCtrl.registerUser);
router.get(
  "/verify/:token",
  paramsValidator(paramsSchema),
  authCtrl.verifyActivationToken
);
router.get("/activation/:token", authCtrl.activateUser);

router.post("/login", authCtrl.login);
router.get("/me", authCheck, authCtrl.getLoggedInUser);
router.get("/logout", authCheck, authCtrl.logoutUser);

router.post("/forgot-password", authCtrl.sendEmailForForgetPassword);
router.get("/verigy-password-token/:token", authCtrl.verifyForgetPasswordToken);
router.post("/set-password/:token", authCtrl.updatePassword);

router.post("/reset-password", (req, res) => {
  res.json({
    result: " password reset",
    message: "password reset",
    data: "data",
  });
});

module.exports = router;
