const express = require("express");
const Product = require("../models/Product");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

// Login form
router.get("/login", function(req, res) {

    if (req.session.isAdmin) {
        return res.redirect("/admin/products");
    }

    res.render("admin/login", {
        title: "Admin Login - Limelight",
        errors: req.flash("error")
    });

});

// Check the password
router.post("/login", function(req, res) {

    const password = req.body && req.body.password;

    if (password && password === process.env.ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        return res.redirect("/admin/products");
    }

    res.status(401).render("admin/login", {
        title: "Admin Login - Limelight",
        errors: ["Incorrect password"]
    });

});

// Every route below this line needs a logged-in admin
router.use(requireAdmin);

// Logout
router.post("/logout", function(req, res, next) {

    req.session.destroy(function(error) {

        if (error) {
            return next(error);
        }

        res.clearCookie("connect.sid");
        res.redirect("/admin/login");

    });

});

// All products in a table
router.get("/products", async function(req, res) {

    const products = await Product.find().sort({ createdAt: -1, _id: -1 });

    res.render("admin/products", {
        title: "Manage Products - Limelight",
        products: products,
        success: req.flash("success")
    });

});

module.exports = router;
