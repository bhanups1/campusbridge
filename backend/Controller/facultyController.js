import Faculty from '../model/Faculty.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const registerFaculty = async (req, res) => {
  try {
    const {
      name,
      email,
      facultyId,
      department,
      phone,
      password,
      confirmPassword
    } = req.body;

    if (!name || !email || !facultyId || !department || !phone|| !password || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    const existingFaculty = await Faculty.findOne({ email });
    if (existingFaculty) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Convert uploaded image to base64 string
    let profileImage = null;
    if (req.file) {
      profileImage = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    }

    const newFaculty = new Faculty({
      name,
      email,
      facultyId,
      department,
      phone,
      password: hashedPassword,
      profileImage
    });

    await newFaculty.save();

    res.status(201).json({ message: 'Faculty registered successfully' });
  } catch (error) {
    console.error('❌ Error registering faculty:', error);
    res.status(500).json({ message: 'Server error' });
  }
};






export const loginFaculty = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate fields
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Check if faculty exists
    const faculty = await Faculty.findOne({ email });
    if (!faculty) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, faculty.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: faculty._id, role: 'faculty' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      faculty: {
        id: faculty._id,
        name: faculty.name,
        email: faculty.email,
        facultyId: faculty.facultyId,
        department: faculty.department,
        phone:faculty.phone,
        profileImage: faculty.profileImage
      }
    });
  } catch (err) {
    console.error('❌ Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


 export const getUserById = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      console.log("❌ Unauthorized: User ID not found in request");
      return res.status(401).json({ message: "Unauthorized" });
    }

    console.log("🔹 Fetching profile for user:", req.user._id);

    const user = await Faculty.findById(req.user._id);
    if (!user) {
      console.log("❌ User not found");
      return res.status(404).json({ message: "User not found" });
    }

    console.log("✅ User found:", { id: user._id, email: user.email });

   res.status(200).json({
  _id: user._id,
  name: user.name,
  email: user.email,
  profileImage: user.profileImage || "https://via.placeholder.com/100",
  facultyId: user.facultyId || "N/A",
  department: user.department || "Active",
  phone: user.phone,
  password: user.password, // only if absolutely required
  confirmPassword: user.password // use only for frontend display
});

  } catch (error) {
    console.error("❌ Error fetching user:", error.message);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};




export const getAllFaculty = async (req, res) => {
  try {
    const facultyList = await Faculty.find().select('-password');
    res.status(200).json(facultyList);
  } catch (err) {
    console.error('❌ Error fetching faculty list:', err);
    res.status(500).json({ message: 'Server error' });
  }
};




export const updateFacultyProfile = async (req, res) => {
  try {
    const { name, email, facultyId, department, phone } = req.body;

    const updateData = { name, email, facultyId, department, phone };

    if (req.file) {
      updateData.profileImage = `/uploads/${req.file.filename}`;
    }

    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      faculty,
    });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Server error" });
  }
};






export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
   const facultyId = req.user._id;

    console.log("req.user.id:", req.user?.id);


    const faculty = await Faculty.findById(facultyId);
    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, faculty.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    faculty.password = hashedPassword;
    await faculty.save();

    res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({ message: "Server error while changing password" });
  }
};






// Delete faculty profile
export const deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndDelete(req.params.id);
    if (!faculty) return res.status(404).send("Faculty not found");

    res.status(200).send("Faculty deleted");
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).send(err);
  }
};
