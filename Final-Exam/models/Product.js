const mongoose = require("mongoose");

const categories = ["Pret", "Unstitched", "Formals", "Co-Ords"];

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    price: {
        type: Number,
        required: [true, "Price is required"],
        min: [0, "Price cannot be below 0"],
        cast: "Price must be a number"
    },
    category: {
        type: String,
        required: [true, "Category is required"],
        enum: {
            values: categories,
            message: "Please choose a valid category"
        }
    },
    image: String,
    description: String,
    stock: {
        type: Number,
        min: [0, "Stock cannot be below 0"],
        default: 10,
        cast: "Stock must be a number"
    }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
module.exports.categories = categories;
