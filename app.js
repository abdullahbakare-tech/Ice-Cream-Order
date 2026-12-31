const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");

const app = express();

//middleware
app.use(express.static("public"));
app.use(express.json());

// Register view engine
app.set("view engine", "ejs");

//database connection
const dbURI =
  "mongodb+srv://abdullahB:q5kXX4ETsT5etkiu@cluster0.epdtu9i.mongodb.net/node-auth";
mongoose
  .connect(dbURI)
  .then((result) => app.listen(3000))
  .catch((err) => console.log(err));

//routes
app.get("/", (req, res) => {
  res.render("home");
});
app.get("/smoothies", (req, res) => {
  res.render("smoothies");
});
app.use(authRoutes);
