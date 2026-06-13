const mongoose = require("mongoose");

mongoose.connect(process.env.CONN_STR);

const db = mongoose.connection;

db.on("connection", () => {
  console.log("Database Connection Successfull");
});
db.on("err", () => {
  console.log("Database Connection Failed");
});

module.export = db;
