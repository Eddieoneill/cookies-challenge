const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const port = 8000;

app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => {
  res.cookie("key1", "value1", {
    maxAge: 1000,
    httpOnly: true,
    sameSite: "strict",
  });
  res.cookie("key2", "value2", {
    maxAge: 1000,
    httpOnly: true,
    sameSite: "strict",
  });
  res.send("Hello World");
});
app.get("/login/:username", (req, res) => {
  res.cookie("name", req.params, {
    maxAge: 10000,
    httpOnly: true,
    sameSite: "strict",
  });
  res.send("You've successfully logged in");
});

app.get("/hello", (req, res) => {
  const name = req.cookies.name;
  if (name) {
    console.log(name);
    res.send(`Hello ${name.username}`);
  } else {
    res.send("Not logged in");
  }
});

app.listen(port, () =>
  console.log(`Example app listening at http://localhost:${port}`),
);
