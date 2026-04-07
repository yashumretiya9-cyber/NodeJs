// package. json == > type = commonjs == > const express = require ('express' )
// package. json == > type = module == > import express from 'express

const express = require("express");
const path = require("path");
const app = express();

//create a route
app.get("/", function(req, res) {
  res.send("Hello ExressJS 😛😛 !!");
});

app.get("/Profile", function(req, res) {
  res.send("This is profile page 📄📃 !!");
})

app.get("/login", function(req, res) {
  const _dirname = path.resolve();
  const filename = path.join(_dirname,"Pages", "Login.html");
  res.sendFile(filename);
})

app.listen(2026, "localhost", () => {
  console.log("😁 Server Is Running 😁");
});