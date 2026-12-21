const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const bcrypt = require("bcryptjs");
const app = express();
const session = require("express-session");
const productSchema = new mongoose.Schema({
    id: Number,
    name: String,
    price: Number,
    image: String
});


const Product = mongoose.model("Product", productSchema);
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

const User = mongoose.model("User", userSchema);

const orderSchema = new mongoose.Schema({
    userId: String,
    name: String,
    email: String,
    phone: String,
    address: String,
    items: Array,
    total: Number,
    date: {
        type: Date,
        default: Date.now
    }
});

const Order = mongoose.model("Order", orderSchema);



app.use(express.json());
app.use(session({
    secret: "limelight-secret-key",
    resave: false,
    saveUninitialized: false
}));

mongoose.connect("mongodb://127.0.0.1:27017/limelight")
.then(function() {
    console.log("MongoDB connected successfully");

    app.listen(3000, function() {
        console.log("Server is running on port 3000");
    });
})
.catch(function(error) {
    console.log(error);
});

app.get("/api/test", function(req, res) {
    res.status(200).json({
        message: "Server is working"
    });
});
app.get("/api/products", async function(req, res) {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({
            message: "Unable to load products"
        });
    }
});
app.get("/api/products/:id", async function(req, res) {
    try {
        const product = await Product.findOne({
            id: Number(req.params.id)
        });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({
            message: "Unable to load product"
        });
    }
});

app.post("/api/auth/register", async function(req, res) {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email: email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "Registration successful"
        });

    } catch (error) {

        res.status(500).json({
            message: "Registration failed"
        });

    }

});
app.post("/api/auth/login", async function(req, res) {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await User.findOne({ email: email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        req.session.userId = user._id.toString();

        res.status(200).json({
            message: "Login successful"
        });

    } catch (error) {

        res.status(500).json({
            message: "Login failed"
        });

    }

});

function requireLogin(req, res, next) {

    if (!req.session.userId) {

        return res.status(401).json({
            message: "Please login first"
        });

    }

    next();

}
app.post("/api/auth/logout", function(req, res) {

    req.session.destroy(function(error) {

        if (error) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }

        res.clearCookie("connect.sid");

        res.status(200).json({
            message: "Logout successful"
        });

    });

});

app.post("/api/orders", requireLogin, async function(req, res) {

    try {

        const { name, email, phone, address, items } = req.body;

        if (!name || !email || !phone || !address ||
            !Array.isArray(items) || items.length === 0) {

            return res.status(400).json({
                message: "Invalid order details"
            });
        }

        let total = 0;
        let orderItems = [];

        for (let item of items) {

            let product = await Product.findOne({
                id: item.id
            });

            if (!product || !Number.isInteger(item.quantity) ||
                item.quantity < 1) {

                return res.status(400).json({
                    message: "Invalid product or quantity"
                });
            }

            total += product.price * item.quantity;

            orderItems.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            });
        }

        const order = new Order({
            userId: req.session.userId,
            name: name,
            email: email,
            phone: phone,
            address: address,
            items: orderItems,
            total: total
        });

        await order.save();

        res.status(201).json({
            message: "Order placed successfully!"
        });

    } catch (error) {

        res.status(500).json({
            message: "Unable to place order"
        });

    }

});
app.get("/api/auth/status", function(req, res) {

    res.json({
        loggedIn: !!req.session.userId
    });

});
app.use("/images", express.static(path.join(__dirname, "../images")));

app.get("/:file", function(req, res) {

    const files = ["index.html", "product.html", "cart.html",
                   "style.css", "script.js", "products.json",
                   "login.html", "register.html"];

    if (files.includes(req.params.file)) {

        res.sendFile(path.join(__dirname, "..", req.params.file));

    } else {

        res.status(404).send("File not found");

    }

});



