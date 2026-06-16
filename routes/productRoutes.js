const express = require("express");
const router = express.Router();
const Product = require("../models/productsModel.js");
const {isLoggedin, isSeller, isCreator} = require("../middlewares.js");

router.get("/products", async (req, res) => {
  const products = await Product.find();
  res.render("products/product.ejs", {products});
});

router.get("/products/show/:id", async (req, res) => {
  try {
    const {id} = req.params;
    const product = await Product.findById(id).populate("reviews");
    res.render("../views/products/show.ejs", {product});
  } catch (e) {
    res.status(404).render("partials/error.ejs");
  }
});

router.get("/products/new", isLoggedin, isSeller, (req, res) => {
  res.render("../views/products/new.ejs");
});

router.post("/products/create", isLoggedin, isSeller, async (req, res) => {
  try {
    const {name, price, image, desc} = req.body;
    const user = req.user;
    const p = await Product.insertOne({name, price, image, author: user, desc});

    req.flash("success", "Your product has been created");
    res.redirect("/products");
  } catch (e) {
    res.status(500).send(e);
  }
});

router.get("/products/:id/edit", isLoggedin, isSeller, async (req, res) => {
  const {id} = req.params;
  const product = await Product.findById(id);
  res.render("../views/products/edit.ejs", {product});
});

router.post("/products/:id/edit", isLoggedin, isCreator, async (req, res) => {
  const {id} = req.params;
  const {name, price, image, desc} = req.body;
  const product = await Product.findByIdAndUpdate(
    {_id: id},
    {name, price, image, desc},
  );
  req.flash("success", "Your product has been edited successfully");
  res.redirect(`/products/show/${id}`);
});

router.delete(
  "/products/:id/delete",
  isLoggedin,
  isCreator,
  async (req, res) => {
    const {id} = req.params;
    await Product.findByIdAndDelete(id);
    req.flash("error", "Yor product has been deleted");
    res.redirect("/products");
  },
);

module.exports = router;
