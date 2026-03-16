// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// import cloudinary from "../config/cloudinary.js";
// import User from "../model/User.model.js";

// const signup = async (req, res) => {
//   try {
//     console.log("Received Body:", req.body);
//     console.log("Received File:", req.file);

//     const {
//       username,
//       email,
//       password,
//       confirmPassword,
//       batch,
//       linkedInId,
//     } = req.body;

//     // if (password !== confirmPassword) {
//     //   return res.status(400).json({ message: "Passwords do not match" });
//     // }

//     const normalizedUsername = username.trim().toLowerCase();

//     const existingUsername = await User.findOne({
//       username: normalizedUsername,
//     });
//     if (existingUsername) {
//       return res.status(400).json({ message: "Username already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     let profileImage = null;
//     if (req.file) {
//       const result = await new Promise((resolve, reject) => {
//         cloudinary.uploader
//           .upload_stream({ resource_type: "image" }, (error, result) => {
//             if (error) reject(error);
//             else resolve(result);
//           })
//           .end(req.file.buffer);
//       });
//       profileImage = result.secure_url;
//     }

//     const newUser = new User({
//       username,
//       email,
//       password: hashedPassword,
//       profileImage,
//       batch,
      
//       linkedInId,
//     });
//     console.log("Received LinkedIn ID:", linkedInId); // <-- Add this line

//     await newUser.save();

//     const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
//       expiresIn: "1h",
//     });

//     res
//       .status(201)
//       .json({ message: "User registered successfully", token, user: newUser });
//   } catch (error) {
//     res
//       .status(500)
//       .json({ message: "Something went wrong", error: error.message });
//   }
// };




import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cloudinary from "../config/cloudinary.js";
import User from "../model/User.model.js";

const signup = async (req, res) => {
  try {
    console.log("📥 Received Body:", req.body);
    console.log("🖼️ Received File:", req.file);

    const { username, email, password, confirmPassword, batch, linkedInId } = req.body;
    console.log(username, email, password, confirmPassword, batch, linkedInId);
    

    // ✅ Validate required fields
    if (!username || !email || !password || !batch || !linkedInId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Optional: check if passwords match (uncomment if using confirmPassword)
    // if (password !== confirmPassword) {
    //   return res.status(400).json({ message: "Passwords do not match" });
    // }

    // ✅ Normalize username and check uniqueness
    const normalizedUsername = username.trim().toLowerCase();
    const existingUser = await User.findOne({ username: normalizedUsername });
    if (existingUser) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const existingEmail = await User.findOne({ email: email.trim().toLowerCase() });
    if (existingEmail) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Handle profile image (if uploaded)
    let profileImage = null;
    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ resource_type: "image" }, (error, result) => {
            if (error) reject(error);
            else resolve(result);
          })
          .end(req.file.buffer);
      });
      profileImage = uploadResult.secure_url;
      console.log(profileImage);
      
    }

    // ✅ Create new user
    const newUser = new User({
      username: normalizedUsername,
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      profileImage,
      batch,
      linkedInId,
    });

    await newUser.save();

    // ✅ Generate JWT
    const token = jwt.sign(
      { id: newUser._id },
      process.env.JWT_SECRET || "defaultSecret", // fallback for local dev
      { expiresIn: "1h" }
    );

    console.log("✅ User created:", newUser.username);

    // ✅ Send response with studentId for redirect
    res.status(201).json({
      message: "User registered successfully",
      token,
      user: newUser,
      studentId: newUser._id, // 👈 needed by frontend for redirect
    });
  } catch (error) {
    console.error("❌ Signup Error:", error.message);
    res.status(500).json({
      message: "Something went wrong during signup",
      error: error.message,
    });
  }
};

// export default signup;



const login = async (req, res) => {
  try {
    console.log("🔹 Received request:", req.body);

    const { email, password } = req.body;

    if (!email?.trim() || !password?.trim()) {
      console.log("⚠️ Missing email or password");
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim() });
    if (!user) {
      console.log("❌ User not found in database");
      return res.status(404).json({ message: "User not found" });
    }

    console.log("✅ User found:", { id: user._id, email: user.email });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log("🔹 Password valid:", isPasswordValid);

    if (!isPasswordValid) {
      console.log("❌ Invalid credentials");
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    console.log("🔹 Generated Token:", token);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        profileImage: user.profileImage,
        batch: user.batch,
        status: user.status,
        companyName: user.companyName,
      },
    });
  } catch (error) {
    console.error("❌ Login Error:", error.message);
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      console.log("❌ Unauthorized: User ID not found in request");
      return res.status(401).json({ message: "Unauthorized" });
    }

    console.log("🔹 Fetching profile for user:", req.user._id);

    const user = await User.findById(req.user._id);
    if (!user) {
      console.log("❌ User not found");
      return res.status(404).json({ message: "User not found" });
    }

    console.log("✅ User found:", { id: user._id, email: user.email });

    res.status(200).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      profileImage: user.profileImage || "https://via.placeholder.com/100",
      batch: user.batch || "N/A",
      status: user.status || "Active",
      companyName: user.companyName || "Unknown",
    });
  } catch (error) {
    console.error("❌ Error fetching user:", error.message);
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

export default login;

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching users", error: error.message });
  }
};

const Delete = async (req, res) => {
  const id = req.params.id;

  try {
    const user = await User.findByIdAndDelete(id); // Removed req.body
    if (!user) {
      console.log("User not found.");
      return res.status(404).json({ message: "User not found" });
    }

    console.log("User deleted successfully.");
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Internal server error", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image provided" });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Upload new image to Cloudinary
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "user-profiles",
            transformation: [{ width: 500, height: 500, crop: "fill" }],
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(req.file.buffer);
    });

    // Delete old image from Cloudinary if exists
    if (user.profileImage) {
      const publicId = user.profileImage
        .split("/")
        .slice(-2)
        .join("/")
        .split(".")[0];
      await cloudinary.uploader.destroy(publicId);
    }

    // Update user with new image URL
    user.profileImage = result.secure_url;
    await user.save();

    res.status(200).json({
      message: "Profile image updated successfully",
      user: {
        _id: user._id,
        profileImage: user.profileImage,
        // include other necessary user fields
      },
    });
  } catch (error) {
    console.error("Profile image update error:", error);
    res.status(500).json({
      message: "Failed to update profile image",
      error: error.message,
    });
  }
};



export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // Ensure token-based user ID exists
    const userId = req.user?._id;
    console.log("🔐 Decoded User ID from token:", userId);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID found in token" });
    }

    // Find user by ID
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found", userId });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    // Update password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("❌ Change Password Error:", error);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};


export { signup, login, getAllUsers, getUserById, Delete, updateProfileImage,  };
