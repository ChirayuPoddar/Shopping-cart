const express = require("express");
const router = express.Router();
const User = require("../models/usersModel.js");
const passport = require("passport");

router.get("/login", (req, res) => {
  res.render("auth/login.ejs");
});

router.post(
  "/login",
  passport.authenticate("local", {failureRedirect: "/login"}),
  async (req, res) => {
    req.flash("success", `Welcome ${req.user.username}`);
    res.redirect("/products");
  },
);

router.get("/signup", (req, res) => {
  res.render("auth/signup.ejs");
});

router.post("/signup", async (req, res) => {
  const {username, email, role, password} = req.body;
  const newUser = new User({username, email, role});
  await User.register(newUser, password);
  res.redirect("/login");
});

router.get("/logout", (req, res, next) => {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
});

module.exports = router;
