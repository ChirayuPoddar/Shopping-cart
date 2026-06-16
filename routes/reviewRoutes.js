const express = require("express");
const router = express.Router();
const Product = require("../models/productsModel");
const Review = require("../models/reviewsModel");
const {isLoggedin} = require("../middlewares");

router.post("/products/:id/reviews", isLoggedin, async (req, res) => {
  const {id} = req.params;
  const {rating, comment} = req.body;
  const product = await Product.findById(id);
  const review = await Review.insertOne({rating, comment});
  product.reviews.push(review);
  await product.save();
  req.flash("success", "Review added successfuly");
  res.redirect(`/products/show/${id}`);
});

router.delete(
  "/products/:pid/reviews/delete/:rid",
  isLoggedin,
  async (req, res) => {
    const {pid, rid} = req.params;
    await Review.findByIdAndDelete(rid);
    req.flash("error", "review deleted successfully");
    res.redirect(`/products/show/${pid}`);
  },
);

module.exports = router;
