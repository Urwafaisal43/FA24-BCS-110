require("dotenv").config({ quiet: true });

const mongoose = require("mongoose");
const connectDB = require("./db");
const Product = require("./models/Product");

// N = 10, so P = (10 mod 5) + 8 = 8 products
const products = [
    {
        name: "2 Piece Grip Suit - Embellished",
        price: 11990,
        category: "Pret",
        image: "/images/product1.jpg",
        description: "Solid long shirt with a V-neckline and bead embellishments, paired with contrast trousers. Fabric: Grip.",
        stock: 15
    },
    {
        name: "2 Piece Silk Suit - Embroidered",
        price: 12990,
        category: "Formals",
        image: "/images/product2.jpg",
        description: "Maroon silk shirt with embroidered borders and matching straight trousers. Fabric: Silk.",
        stock: 4
    },
    {
        name: "Silk Kaftan - Embellished",
        price: 8990,
        category: "Pret",
        image: "/images/product3.jpg",
        description: "Light beige kaftan with fine embellishment and matching trousers. Fabric: Silk.",
        stock: 0
    },
    {
        name: "Black Printed Long Shirt",
        price: 9990,
        category: "Unstitched",
        image: "/images/product4.jpg",
        description: "Unstitched black long shirt fabric with a printed border. Fabric: Lawn.",
        stock: 20
    },
    {
        name: "Striped Co-Ord Set",
        price: 7490,
        category: "Co-Ords",
        image: "/images/product5.jpg",
        description: "Relaxed collared shirt with matching striped trousers. Fabric: Cotton.",
        stock: 12
    },
    {
        name: "3 Piece Jacquard Suit",
        price: 16990,
        category: "Formals",
        image: "/images/product6.jpg",
        description: "Black and gold jacquard shirt, trousers and dupatta with a red border. Fabric: Jacquard.",
        stock: 3
    },
    {
        name: "Blue Floral Lawn Suit",
        price: 6990,
        category: "Unstitched",
        image: "/images/product7.jpg",
        description: "White lawn fabric with a blue floral print. Fabric: Lawn.",
        stock: 25
    },
    {
        name: "Floral Printed Co-Ord Set",
        price: 7990,
        category: "Co-Ords",
        image: "/images/product8.jpg",
        description: "Off-white shirt and wide-leg trousers with a colourful floral print. Fabric: Linen.",
        stock: 8
    }
];

async function seed() {

    await connectDB();

    // Old products are deleted first, so running this again makes no duplicates
    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log(products.length + " products inserted");

    await mongoose.disconnect();

}

seed().catch(function(error) {
    console.log("Seeding failed: " + error.message);
    process.exit(1);
});
