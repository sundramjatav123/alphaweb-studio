const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/alphawebstudio";

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  name: String,
  role: String,
  themePreference: String,
});

async function setupAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    const User = mongoose.models.User || mongoose.model("User", UserSchema);

    const existingAdmin = await User.findOne({ email: "admin@alphawebstudio.com" });
    
    if (existingAdmin) {
      console.log("Admin user already exists!");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);
    
    await User.create({
      email: "admin@alphawebstudio.com",
      password: hashedPassword,
      name: "Admin",
      role: "admin",
      themePreference: "dark",
    });

    console.log("✓ Admin user created successfully!");
    console.log("Email: admin@alphawebstudio.com");
    console.log("Password: admin123");
    console.log("⚠️  Please change the password after first login!");

    process.exit(0);
  } catch (error) {
    console.error("Setup failed:", error);
    process.exit(1);
  }
}

setupAdmin();
