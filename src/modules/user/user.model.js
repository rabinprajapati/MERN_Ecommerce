const { string, required } = require("joi");
const mongoose = require("mongoose");
const userSchemaDef = new mongoose.Schema(
  {
    name: { type: String, min: 3, max: 50, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String },
    activationToken: String,
    role: {type:String,enum["admin","seller","customer"],default:"customer"},
    forgetPassword: String,
    image:String,
    address: {shipping:String,billing:String},
    status: {type:String,enum:["notactivated","activated","suspended","deleted"],
      default:"notactivated"
    },
    date_of_birth: Date
  },
  {timestamps:true,
    autoCreate:true,
    autoIndex:true
  }
);

const userModel = mongoose.model("User", userSchemaDef);
module.exports = userModel;
