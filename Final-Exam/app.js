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

connectDB().then(function() {

    app.listen(PORT, function() {
        console.log("Server is running on port " + PORT);
    });

});
