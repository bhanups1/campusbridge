import express from "express";
import multer from "multer";
import { getAllUsers, getUserById, login, signup,Delete, updateProfileImage,changePassword } from "../Controller/User.controller.js";
import {authenticateUser} from "../config/authMiddleware.js";

const Userrouter = express.Router();

// Use memory storage for direct Cloudinary upload
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Signup route with profile image upload
Userrouter.post("/signup", upload.single("profileImage"), signup);

// Login route
Userrouter.post("/login", login);

//profile pic changes
Userrouter.put('/profile-image', authenticateUser, upload.single('profileImage'), updateProfileImage);

// Get all users (protected route)
// Userrouter.get("/users", authenticateUser, getAllUsers);
Userrouter.get("/users", getAllUsers);

Userrouter.get("/profile", authenticateUser, getUserById);

//delete profile

Userrouter.delete('/delete/:id',Delete);

Userrouter.put("/change-password", authenticateUser, changePassword);



export default Userrouter;


