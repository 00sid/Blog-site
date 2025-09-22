const express = require("express");

const client = require("./db/connection.js");
const app = express();

app.get("/", (req, res) => {
  res.send("hello world");
});

app.listen(3000, () => {
  console.log("Server is running");
});
