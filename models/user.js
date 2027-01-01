const mongoose = require("mongoose");
const { isEmail } = require("validator");
const bcrypt = require("bcrypt");

//create a schema to dictate how an object will look
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Please enter an email"],
    unique: true,
    lowercase: true,
    validate: [isEmail, "Please enter a valid email"],
  },
  password: {
    type: String,
    required: [true, "Please enter a password"],
    minlength: [6, "Minimum password length is 6 characters"],
  },
});

// //fire a function after a new user is saved to the database
// userSchema.post("save", function (doc, next) {
//   console.log("new user was created", doc);
//   next();
// });

//fire a function before doc saved to db
userSchema.pre("save", async function () {
  const salt = await bcrypt.genSalt();
  this.password = await bcrypt.hash(this.password, salt);
//   next();
});

const User = mongoose.model("user", userSchema); //model shall be a singular of whatever the user is called.

module.exports = User;
