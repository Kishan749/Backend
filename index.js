require("dotenv").config();

const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/twitter", (req, res) => {
  res.send("bakidotcom");
});

app.get("/login", (req, res) => {
  res.send("<h1>Introduction to Backend</h1>");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});
