
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    const { MONGO_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } =
      process.env;

    if (!MONGO_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Missing required environment variables");
    }

    if (ADMIN_PASSWORD.length < 12) {
      throw new Error("Admin password must be at least 12 characters");
    }

    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    const email = ADMIN_EMAIL.trim().toLowerCase();

    // Migrate existing candidate/recruiter accounts
    await User.updateMany(
      { role: { $in: ["candidate", "recruiter"] } },
      { $set: { role: "user" } }
    );

    // Enforce a single admin account
    const existingAdmin = await User.findOne({ role: "admin" });

    if (existingAdmin) {
      if (existingAdmin.email === email) {
        console.log("The configured admin account already exists.");
        return;
      }

      throw new Error(
        "An admin account already exists. No second admin was created."
      );
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      existingUser.name = ADMIN_NAME;
      existingUser.password = hashedPassword;
      existingUser.role = "admin";

      await existingUser.save();

      console.log("Existing account promoted to admin.");
    } else {
      await User.create({
        name: ADMIN_NAME,
        email,
        password: hashedPassword,
        role: "admin",
      });

      console.log("Admin account created successfully.");
    }
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
