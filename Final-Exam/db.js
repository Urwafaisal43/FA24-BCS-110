const mongoose = require("mongoose");

// Used by app.js and seed.js
async function connectDB() {

    try {

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        });

        console.log("Connected to MongoDB");

    } catch (error) {

        console.log("Could not connect to MongoDB: " + error.message);
        process.exit(1);

    }

}

module.exports = connectDB;
