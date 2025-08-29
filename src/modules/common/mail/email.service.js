require("dotenv").config();
const nodemailer = require("nodemailer");

class EmailService {
  transporter;
  constructor() {
    console.log(process.env.SMTP_HOST);
    this.transporter = nodemailer.createTransport({
      // host: "sandbox.smtp.mailtrap.io",
      // port: 587,
      // secure: false, // true for port 465, false for other ports
      // auth: {
      //   user: "3342445031131b",
      //   pass: "bf8dcc4106bada",
      // },

      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: "rabinpjpt@gmail.com",
        pass: "qjow dgor zoql iqgf",
      },
    });
  }

  sendMail = async (to, sub, message) => {
    try {
      await this.transporter.sendMail({
        from: "no-reply@gmail.com", // sender address
        to: to, // list of receivers
        subject: sub, // Subject line
        html: message, // html body
      });
    } catch (error) {
      console.log("Email error:" + error);
      throw error;
    }
  };
}

module.exports = EmailService;
