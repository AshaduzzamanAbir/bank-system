const mongoose = require("mongoose");

function connectDB() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("Server is connected successfully to the DB");
    })
    .catch((error) => {
      console.error("Server is connected Error to the DB:", error);
      process.exit(1);
    });
}

module.exports = connectDB;
