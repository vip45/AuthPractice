const express = require("express");
const app = express();
require("dotenv").config();
require('./Models/db.js')

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  let url = req.url;
  console.log("URL : ", url);
  res.send(`Server is running on ${url}`);
});
app.get("/:id", (req, res) => {
  let url = req.url;
  console.log("URL : ", url);
  res.send(`Server is running on ${url}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
