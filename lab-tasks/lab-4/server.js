
const express = require("express");

const app = express();

app.use(express.static(__dirname));

const products = [
    { id: 1, name: "Shirt", price: 1500 },
    { id: 2, name: "Jeans", price: 2500 },
    { id: 3, name: "Shoes", price: 3000 },
    { id: 4, name: "Watch", price: 2000 },
    { id: 5, name: "Handbag", price: 1800 }
];

app.get("/api/products", function(req, res) {
    res.status(200).json(products);
});

app.listen(3000, function() {
    console.log("Server is running on port 3000");
});
