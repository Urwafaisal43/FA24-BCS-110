const mongoose = require("mongoose");
const products = require("../products.json");

const productSchema = new mongoose.Schema({
    id: Number,
    name: String,
    price: Number,
    image: String
});

const Product = mongoose.model("Product", productSchema);

async function insertProducts() {
    await mongoose.connect("mongodb://127.0.0.1:27017/limelight");

    if (await Product.countDocuments() === 0) {
        await Product.insertMany(products);
        console.log("Products inserted successfully");
    } else {
        console.log("Products already exist");
    }

    await mongoose.disconnect();
}

insertProducts().catch(function(error) {
    console.log(error);
});