


import React, { useState } from 'react';
import { Upload, User, Mail, Lock, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import API from '../Api/axioninstance';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    batch: '',
    linkedInId: '',
    profileImage: null,
    profileImagePreview: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    setError("Passwords do not match!");
    return;
  }
  if (!formData.batch) {
    setError("Please select your batch");
    return;
  }

  const dataToSend = new FormData();
  Object.entries(formData).forEach(([key, value]) => {
    if (key !== 'profileImagePreview') dataToSend.append(key, value);
  });

  setLoading(true);
  setError('');

  try {
    const response = await API.post(`/auth/signup`,
       dataToSend);

    const data = await response.data;

    if (!response.ok) throw new Error(data.message || "Registration failed!");

    // ⭐ Navigate to Student Login Page
    navigate("/student/login");

  } catch (err) {
    setError(err.message || "Network error! Please try again.");
  } finally {
    setLoading(false);
  }
};

  const handleImageChange = (e) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      if (file.size > 2 * 1024 * 1024) {
        setError('File size should be less than 2MB');
        return;
      }
      setFormData(prev => ({
        ...prev,
        profileImage: file,
        profileImagePreview: URL.createObjectURL(file),
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center p-4 mt-4">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Left Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:block w-full md:w-1/2 bg-gradient-to-br from-indigo-100 to-purple-200 p-8 flex items-center justify-center"
        >
          <img src="/image/signup.png" alt="Sign Up Illustration" className="w-full h-auto max-h-[500px] object-contain"/>
        </motion.div>

        {/* Form Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full md:w-1/2 p-8 md:p-10"
        >
          <div className="w-full max-w-md mx-auto space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
              <p className="text-gray-500 mt-2">Fill in your details to get started</p>
            </div>

            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { id: 'username', type: 'text', placeholder: 'Username', icon: <User className="w-5 h-5 text-gray-400"/> },
                { id: 'email', type: 'email', placeholder: 'Email', icon: <Mail className="w-5 h-5 text-gray-400"/> },
                { id: 'password', type: 'password', placeholder: 'Password', icon: <Lock className="w-5 h-5 text-gray-400"/> },
                { id: 'confirmPassword', type: 'password', placeholder: 'Confirm Password', icon: <Lock className="w-5 h-5 text-gray-400"/> },
                { id: 'linkedInId', type: 'text', placeholder: 'linkedIn ID', icon: <User className="w-5 h-5 text-gray-400"/> },
              ].map(field => (
                <div key={field.id} className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">{field.icon}</div>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    value={formData[field.id]}
                    onChange={e => setFormData(prev => ({ ...prev, [field.id]: e.target.value }))}
                  />
                </div>
              ))}

              <div className="relative">
                <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-3"/>
                <select
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.batch}
                  onChange={e => setFormData(prev => ({ ...prev, batch: e.target.value }))}
                >
                  <option value="">Select Batch</option>
                  <option value="2020-2024">2020-2024</option>
                  <option value="2021-2025">2021-2025</option>
                  <option value="2022-2026">2022-2026</option>
                  <option value="2023-2027">2023-2027</option>
                </select>
              </div>

              {/* Profile Image Upload */}
              <label className="w-full flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-all">
                <div className="relative mb-3">
                  {formData.profileImagePreview ? (
                    <img src={formData.profileImagePreview} alt="Preview" className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"/>
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center"><Upload className="w-6 h-6 text-indigo-500"/></div>
                  )}
                </div>
                <span className={`text-sm font-medium ${formData.profileImagePreview ? 'text-indigo-600' : 'text-gray-500'}`}>
                  {formData.profileImagePreview ? 'Change Profile Image' : 'Upload Profile Image'}
                </span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageChange}/>
              </label>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:from-indigo-700 hover:to-purple-700'}`}
              >
                {loading ? 'Processing...' : 'Create Account'}
              </button>
            </form>

            <div className="text-center text-sm text-gray-500">
              Already have an account?{' '}
              <button onClick={() => navigate('/student/login')} className="text-indigo-600 font-medium hover:underline">Sign in</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SignUp;
