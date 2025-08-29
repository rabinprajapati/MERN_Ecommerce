require("dotenv").config();
const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URL, {
      dbName: process.env.MONGO_DB_NAME,
      autoCreate: true,
      autoIndex: true,
    });
    console.log("database connected successfully");
  } catch (error) {
    console.log(error);
    console.log("database connection error");

    process.exit();
  }
};

dbConnect();
