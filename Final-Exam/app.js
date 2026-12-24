require("dotenv").config({ quiet: true });

const express = require("express");
const path = require("path");

const connectDB = require("./db");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use("/", shopRoutes);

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
