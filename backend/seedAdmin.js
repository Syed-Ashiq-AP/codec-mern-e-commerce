import mongoose from "mongoose";
import User from "./models/User.js";
import dotenv from "dotenv";

dotenv.config();

const seedAdmin = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected...");

        // Check if admin already exists
        const adminExists = await User.findOne({ email: "admin@example.com" });

        if (adminExists) {
            console.log("Admin user already exists!");
            process.exit(0);
        }

        // Create admin user (password will be hashed automatically by the model)
        await User.create({
            name: "Admin User",
            email: "admin@example.com",
            password: "Admin@123",
            role: "admin",
        });
        console.log("Admin user created successfully!");
        console.log("Email: admin@example.com");
        console.log("Password: Admin@123");
        console.log("⚠️  Please change the password after first login!");

        process.exit(0);
    } catch (error) {
        console.error("Error seeding admin:", error);
        process.exit(1);
    }
};

seedAdmin();
