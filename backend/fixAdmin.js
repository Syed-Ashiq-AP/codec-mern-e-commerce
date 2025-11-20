import mongoose from "mongoose";
import User from "./models/User.js";
import dotenv from "dotenv";

dotenv.config();

const fixAdmin = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected...");

        // Delete the broken admin user
        await User.deleteOne({ email: "admin@gmail.com" });
        console.log("Deleted old admin user with email: admin@gmail.com");

        // Create new admin user with correct setup
        await User.create({
            name: "Admin",
            email: "admin@gmail.com",
            password: "Admin@123",
            role: "admin",
        });

        console.log("✅ New admin user created successfully!");
        console.log("Email: admin@gmail.com");
        console.log("Password: Admin@123");
        console.log("⚠️  Please change the password after first login!");

        process.exit(0);
    } catch (error) {
        console.error("Error fixing admin:", error);
        process.exit(1);
    }
};

fixAdmin();
