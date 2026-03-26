const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb+srv://akshithdk_db_user:mango@cluster0.yisdawt.mongodb.net/curewell-d",
    );

    console.log("MongoDB Connected to:", conn.connection.name);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;
