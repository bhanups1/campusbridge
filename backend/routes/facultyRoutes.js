


import express from 'express';
import multer from 'multer';
import { registerFaculty,loginFaculty,getUserById , getAllFaculty,updateFacultyProfile, changePassword, deleteFaculty } 
from '../Controller/facultyController.js';
import { authenticateUser } from '../config/authMiddleware.js';

const router = express.Router();

// Use memory storage for in-memory image upload (e.g., for base64 or cloud storage)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Public registration route
// router.post('/register', upload.single('profileImage'), registerFaculty);

router.post('/register', upload.single('profileImage'), (req, res, next) => {
  console.log("📥 /api/faculty/register hit");
  next();
}, registerFaculty);


router.post('/login',loginFaculty);
router.get('/me', authenticateUser, getUserById );    // GET /api/faculty/me
router.get('/all',  getAllFaculty);  
router.put("/update/:id", authenticateUser, upload.single("profileImage"), updateFacultyProfile);

router.post("/change-password", authenticateUser, changePassword);


// // Routes
// router.put("/update-image/:id", authenticateUser, upload.single("profileImage"), updateFacultyImage);
router.delete("/delete/:id", authenticateUser, deleteFaculty);

export default router;
