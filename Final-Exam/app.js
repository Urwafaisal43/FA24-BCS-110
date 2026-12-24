require("dotenv").config({ quiet: true });

const express = require("express");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");

const connectDB = require("./db");
const shopRoutes = require("./routes/shop");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

// Reads the data of submitted forms into req.body
app.use(express.urlencoded({ extended: false }));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true }
}));

// Flash uses the session, so it comes after it
app.use(flash());

app.use("/", shopRoutes);
app.use("/admin", adminRoutes);

// No route matched the URL
app.use(function(req, res) {
    res.status(404).render("404", {
        title: "Page not found",
        message: "Page not found"
    });
});

// Error handler: four parameters, always last
app.use(function(error, req, res, next) {
    console.error(error);
    res.status(500).render("500", { title: "Something went wrong" });
});

connectDB().then(function() {

    app.listen(PORT, function() {
        console.log("Server is running on port " + PORT);
    });

});
