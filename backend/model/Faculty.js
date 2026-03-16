
import mongoose,{Schema} from 'mongoose';

const facultySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  facultyId: {
    type: String,
    required: true,
    unique: true
  },
  department: {
  type: String,
  required: true,
  enum: [
    "Computer Science",
    "Electrical Engineering",
    "Mechanical Engineering",
    "Placement Cell",
    "Management",
    "Civil Engineering",
    
  ]
},
phone: {
  type: String,
  required: true,
  match: [/^(\+91)?[6-9]\d{9}$/, "Please enter a valid Indian phone number"]
},

  password: {
    type: String,
    required: true
  },
  profileImage: {
    type: String, // or Buffer if storing image data
    default: null,
    required:false
  }
}, {
  timestamps: true
});

const Faculty= new mongoose.model('Faculty',facultySchema)
export default Faculty;