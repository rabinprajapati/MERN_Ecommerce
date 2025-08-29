const Joi = require("joi");
const EmailService = require("../common/mail/email.service");
const { randomString } = require("../../config/helper.config");
class authController {
  registerUser = async (req, res, next) => {
    const payload = req.body;
    const file = req.file;
    payload.activationToken = randomString(20);
    const link = "http::/localhost:/" + payload.activationToken;
    const message = `Your account is registered. Please verify it. <a>${link}</a>`;

    const email = new EmailService();
    await email.sendMail(payload.email, "User Activation", message);
    res.json({
      result: payload,
      message: "user registered",
      meta: null,
    });
  };
  verifyActivationToken = (req, res) => {
    res.json({
      result: "token verified",
      message: "token verified",
      data: "data",
    });
  };
  activateUser = (req, res) => {
    res.json({
      result: "user activation",
      message: "user activation",
      data: "data",
    });
  };
  login = (req, res) => {
    res.json({ result: "user login", message: "user login", data: "data" });
  };
  getLoggedInUser = (req, res, next) => {
    res.json({
      result: null,
      message: "in auth check",
      data: "data",
    });
  };
  logoutUser = (req, res) => {
    res.json({
      result: "logout success",
      message: "logout success",
      data: "data",
    });
  };
  sendEmailForForgetPassword = (req, res) => {
    res.json({
      result: "forgot password",
      message: "forgot password",
      data: "data",
    });
  };
  verifyForgetPasswordToken = (req, res, next) => {
    res.json({
      result: "forgot password",
      message: "forgot password",
      data: "data",
    });
  };
  updatePassword = (req, res) => {
    res.json({
      result: "user password set",
      message: "user password set",
      data: "data",
    });
  };
}

const authCtrl = new authController();
module.exports = authCtrl;
