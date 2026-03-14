const express = require("express");
const app = express();

const PORT = 5011;

app.use(express.static("public"));

app.get("/iframe-website1", (req, res) => {
  res.sendFile(__dirname + "/public/iFrame-website1.html");
});

app.get("/iframe-website2", (req, res) => {
  res.sendFile(__dirname + "/public/iFrame-website.html");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
});