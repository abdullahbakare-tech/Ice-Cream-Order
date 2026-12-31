const mongoose = require("mongoose");
const { isEmail } = require("validator");

//create a schema to dictate how an object will look
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Please enter an email"],
    unique: true,
    lowercase: true,
    validate: [(val) => {}, ""],
  },
  password: {
    type: String,
    required: [true, "Please enter a password"],
    minlength: [6, "Minimum password length is 6 characters"],
  },
});

const User = mongoose.model("user", userSchema); //model shall be a singular of whatever the user is called.

module.exports = User;
