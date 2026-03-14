const express = require("express");
const app = express();

const PORT = 5010;

app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', 'frame-ancestors', 'self');
  next();
});
app.use(express.static("public"));

app.get("/example1", (req, res) => {
  res.sendFile(__dirname + "/public/example1.html");
});

app.get("/example2", (req, res) => {
  res.sendFile(__dirname + "/public/example2.html");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
});