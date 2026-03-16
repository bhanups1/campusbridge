// import React, { useState } from 'react';
// import axios from 'axios';
// import { Upload, X, Plus, Trash2 } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';



// const ReviewModal = ({ onClose, isSelected }) => {

//   const navigate=useNavigate();
//   const [skills, setSkills] = useState([]);
//   const [newSkill, setNewSkill] = useState('');
//   const [experience, setExperience] = useState('');
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const handleAddSkill = () => {
//     if (newSkill.trim()) {
//       setSkills(prev => [...prev, newSkill.trim()]);
//       setNewSkill('');
//     }
//   };

//   const handleRemoveSkill = (index) => {
//     setSkills(prev => prev.filter((_, i) => i !== index));
//   };

//   const handleFileChange = (e) => {
//     const selectedFiles = [...e.target.files].filter(file => file.type === 'application/pdf');
//     if (selectedFiles.length > 0) {
//       setFiles(selectedFiles);
//     } else {
//       alert('Please upload only PDF files.');
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     const token = localStorage.getItem("token");
//     if (!token) {
//       alert("You must be logged in to submit a review.");
//       return;
//     }

//     if (!skills.length || !experience.trim()) {
//       setError("Please fill out all required fields.");
//       return;
//     }

//     const formData = new FormData();
//     skills.forEach(skill => formData.append("skills[]", skill));
//     formData.append("experience", experience);
//     files.forEach(file => formData.append("documents", file));

//     try {
//       setLoading(true);
//       await axios.post("http://localhost:8082/api/review/create", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       alert("Review submitted successfully!");
//       setSkills([]);
//       setExperience('');
//       setFiles([]);
//       onClose();
//     } catch (error) {
//       console.error("Error submitting review:", error);
//       setError(error.response?.data?.message || "Failed to submit review.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 mt-20">
//       <div className="bg-white rounded-xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto relative shadow-2xl border animate-slide-up">
//         <div className="flex justify-center mb-4">
//           <img 
//             src='/src/components/image/53902.jpg'
//             alt="Company Logo" 
//             className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg hover:scale-105 transition"
//           />
//         </div>
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//             {isSelected ? 'Share Your Success Story 🌟' : 'Share Your Experience 💼'}
//           </h2>
//           <button 
//   onClick={() => {navigate("/");}}
 
//   className="p-1 rounded-full hover:bg-gray-100 transition-all duration-300 hover:rotate-90"
// >
//   <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
// </button>
//         </div>
//         <div className="space-y-6">
//           <div>
//             <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
//               {isSelected ? '🚀 Skills That Helped You Get Selected' : '🔧 Skills To Improve'}
//             </h3>
//             <div className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 value={newSkill}
//                 onChange={(e) => setNewSkill(e.target.value)}
//                 className="flex-1 rounded-lg border-gray-200 shadow-sm p-2"
//                 placeholder="Enter a skill..."
//               />
//               <button
//                 onClick={handleAddSkill}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//               >
//                 <Plus className="w-4 h-4" />
//               </button>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {skills.map((skill, index) => (
//                 <div key={index} className="bg-blue-50 px-3 py-1 rounded-full flex items-center gap-2">
//                   <span className="text-blue-700">{skill}</span>
//                   <button onClick={() => handleRemoveSkill(index)}>
//                     <Trash2 className="w-4 h-4 text-blue-500" />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">📝 Share Your Experience</label>
//             <textarea 
//               value={experience} 
//               onChange={(e) => setExperience(e.target.value)} 
//               className="w-full h-32 resize-none rounded-lg border-2 p-3"
//               placeholder="Tell us about your interview experience..."
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">📁 Upload Supporting Documents</label>
//             <input type="file" multiple onChange={handleFileChange} />
//           </div>
//           <button 
//             onClick={handleSubmit} 
//             disabled={loading} 
//             className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg"
//           >
//             {loading ? 'Submitting...' : '🚀 Submit Review'}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReviewModal;








// import React, { useState } from 'react';
// import axios from 'axios';
// import { Upload, X, Plus, Trash2, CheckCircle } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const ReviewModal = ({ onClose, isSelected }) => {
//   const navigate = useNavigate();
//   const [skills, setSkills] = useState([]);
//   const [newSkill, setNewSkill] = useState('');
//   const [experience, setExperience] = useState('');
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showSuccess, setShowSuccess] = useState(false);

//   const handleAddSkill = () => {
//     if (newSkill.trim()) {
//       setSkills(prev => [...prev, newSkill.trim()]);
//       setNewSkill('');
//     }
//   };

//   const handleRemoveSkill = (index) => {
//     setSkills(prev => prev.filter((_, i) => i !== index));
//   };

//   const handleFileChange = (e) => {
//     const selectedFiles = [...e.target.files].filter(file => file.type === 'application/pdf');
//     if (selectedFiles.length > 0) {
//       setFiles(selectedFiles);
//     } else {
//       alert('Please upload only PDF files.');
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     const token = localStorage.getItem("token");
//     if (!token) {
//       alert("You must be logged in to submit a review.");
//       return;
//     }

//     if (!skills.length || !experience.trim()) {
//       setError("Please fill out all required fields.");
//       return;
//     }

//     const formData = new FormData();
//     skills.forEach(skill => formData.append("skills[]", skill));
//     formData.append("experience", experience);
//     files.forEach(file => formData.append("documents", file));

//     try {
//       setLoading(true);
//       await axios.post("http://localhost:8082/api/review/create", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       // Show success popup
//       setShowSuccess(true);
      
//       // Close after 2 seconds
//       setTimeout(() => {
//         setShowSuccess(false);
//         setSkills([]);
//         setExperience('');
//         setFiles([]);
//         onClose();
//       }, 2000);
      
//     } catch (error) {
//       console.error("Error submitting review:", error);
//       setError(error.response?.data?.message || "Failed to submit review.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 mt-20">
//       {/* Success Popup */}
//       {showSuccess && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//           <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm text-center animate-bounce-in">
//             <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
//             <h3 className="text-2xl font-bold text-green-600 mb-2">Success!</h3>
//             <p className="text-gray-600 mb-4">Your review has been submitted successfully.</p>
//             <div className="w-full bg-green-100 h-2 rounded-full overflow-hidden">
//               <div className="bg-green-500 h-full animate-progress"></div>
//             </div>
//           </div>
//         </div>
//       )}
      
//       <div className={`bg-white rounded-xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto relative shadow-2xl border animate-slide-up ${showSuccess ? 'opacity-30' : ''}`}>
//         <div className="flex justify-center mb-4">
//           <img 
//             src='/src/components/image/53902.jpg'
//             alt="Company Logo" 
//             className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg hover:scale-105 transition"
//           />
//         </div>
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//             {isSelected ? 'Share Your Success Story 🌟' : 'Share Your Experience 💼'}
//           </h2>
//           <button 
//             onClick={() => {navigate("/");}}
//             className="p-1 rounded-full hover:bg-gray-100 transition-all duration-300 hover:rotate-90"
//           >
//             <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
//           </button>
//         </div>
//         <div className="space-y-6">
//           <div>
//             <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
//               {isSelected ? '🚀 Skills That Helped You Get Selected' : '🔧 Skills To Improve'}
//             </h3>
//             <div className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 value={newSkill}
//                 onChange={(e) => setNewSkill(e.target.value)}
//                 className="flex-1 rounded-lg border-gray-200 shadow-sm p-2"
//                 placeholder="Enter a skill..."
//               />
//               <button
//                 onClick={handleAddSkill}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//               >
//                 <Plus className="w-4 h-4" />
//               </button>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {skills.map((skill, index) => (
//                 <div key={index} className="bg-blue-50 px-3 py-1 rounded-full flex items-center gap-2">
//                   <span className="text-blue-700">{skill}</span>
//                   <button onClick={() => handleRemoveSkill(index)}>
//                     <Trash2 className="w-4 h-4 text-blue-500" />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">📝 Share Your Experience</label>
//             <textarea 
//               value={experience} 
//               onChange={(e) => setExperience(e.target.value)} 
//               className="w-full h-32 resize-none rounded-lg border-2 p-3"
//               placeholder="Tell us about your interview experience..."
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">📁 Upload Supporting Documents</label>
//             <input type="file" multiple onChange={handleFileChange} />
//           </div>
//           {error && <div className="text-red-500 text-sm">{error}</div>}
//           <button 
//             onClick={handleSubmit} 
//             disabled={loading} 
//             className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
//           >
//             {loading ? 'Submitting...' : '🚀 Submit Review'}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReviewModal;













// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Upload, X, Plus, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import API from '../Api/axioninstance';

// const ReviewModal = ({ onClose, isSelected }) => {
//   const navigate = useNavigate();
//   const [skills, setSkills] = useState([]);
//   const [newSkill, setNewSkill] = useState('');
//   const [experience, setExperience] = useState('');
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [showLoginPrompt, setShowLoginPrompt] = useState(false); // New state for login prompt


//   // Check authentication when component mounts
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       setShowLoginPrompt(true);
//     }
//   }, []);

//   const handleAddSkill = () => {
//     if (newSkill.trim()) {
//       setSkills(prev => [...prev, newSkill.trim()]);
//       setNewSkill('');
//     }
//   };

//   const handleRemoveSkill = (index) => {
//     setSkills(prev => prev.filter((_, i) => i !== index));
//   };

//   const handleFileChange = (e) => {
//     const selectedFiles = [...e.target.files].filter(file => file.type === 'application/pdf');
//     if (selectedFiles.length > 0) {
//       setFiles(selectedFiles);
//     } else {
//       alert('Please upload only PDF files.');
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     const token = localStorage.getItem("token");
//     console.log(token);
//     if (!token) {
//       setShowLoginPrompt(true);
//       return;
//     }

//     if (!skills.length || !experience.trim()) {
//       setError("Please fill out all required fields.");
//       return;
//     }

//     const formData = new FormData();
//     skills.forEach(skill => formData.append("skills[]", skill));
//     formData.append("experience", experience);
//     files.forEach(file => formData.append("documents", file));

//     try {
//       setLoading(true);
//      await API.post(`/review/create`, formData, {
  
// });


//       setShowSuccess(true);
//       setTimeout(() => {
//         setShowSuccess(false);
//         setSkills([]);
//         setExperience('');
//         setFiles([]);
//         onClose();
//       }, 2000);
      
//     } catch (error) {
//       console.error("Error submitting review:", error);
//       setError(error.response?.data?.message || "Failed to submit review.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLoginRedirect = () => {
//     setShowLoginPrompt(false);
//     navigate("/student/login"); // Adjust this to your login route
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 mt-20">
//       {/* Login Prompt Popup */}
//       {showLoginPrompt && (
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           className="fixed inset-0 flex items-center justify-center z-50"
//         >
//           <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm w-full text-center">
//             <div className="flex justify-center mb-4">
//               <AlertCircle className="w-16 h-16 text-yellow-500" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 mb-2">Login Required</h3>
//             <p className="text-gray-600 mb-6">You need to login to submit a review.</p>
//             <div className="flex gap-4 justify-center">
//               <button
//                 onClick={() => setShowLoginPrompt(false)}
//                 className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleLoginRedirect}
//                 className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//               >
//                 Go to Login
//               </button>
//             </div>
//           </div>
//         </motion.div>
//       )}

//       {/* Success Popup */}
//       {showSuccess && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//           <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm text-center animate-bounce-in">
//             <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
//             <h3 className="text-2xl font-bold text-green-600 mb-2">Success!</h3>
//             <p className="text-gray-600 mb-4">Your review has been submitted successfully.</p>
//             <div className="w-full bg-green-100 h-2 rounded-full overflow-hidden">
//               <div className="bg-green-500 h-full animate-progress"></div>
//             </div>
//           </div>
//         </div>
//       )}
      
//       <div className={`bg-white rounded-xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto relative shadow-2xl border animate-slide-up ${(showSuccess || showLoginPrompt) ? 'opacity-30' : ''}`}>
//         <div className="flex justify-center mb-4">
//           <img 
//             src='/image/2456038.jpg" alt="Example'
//             alt="Company Logo" 
//             className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg hover:scale-105 transition"
//           />
//         </div>
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//             {isSelected ? 'Share Your Success Story 🌟' : 'Share Your Experience 💼'}
//           </h2>
//           <button 
//             onClick={() => {navigate("/");}}
//             className="p-1 rounded-full hover:bg-gray-100 transition-all duration-300 hover:rotate-90"
//           >
//             <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
//           </button>
//         </div>
//         <div className="space-y-6">
//           <div>
//             <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
//               {isSelected ? '🚀 Skills That Helped You Get Selected' : '🔧 Skills To Improve'}
//             </h3>
//             <div className="flex gap-2 mb-2">
//               <input
//                 type="text"
//                 value={newSkill}
//                 onChange={(e) => setNewSkill(e.target.value)}
//                 className="flex-1 rounded-lg border-gray-200 shadow-sm p-2"
//                 placeholder="Enter a skill..."
//               />
//               <button
//                 onClick={handleAddSkill}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//               >
//                 <Plus className="w-4 h-4" />
//               </button>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {skills.map((skill, index) => (
//                 <div key={index} className="bg-blue-50 px-3 py-1 rounded-full flex items-center gap-2">
//                   <span className="text-blue-700">{skill}</span>
//                   <button onClick={() => handleRemoveSkill(index)}>
//                     <Trash2 className="w-4 h-4 text-blue-500" />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">📝 Share Your Experience</label>
//             <textarea 
//               value={experience} 
//               onChange={(e) => setExperience(e.target.value)} 
//               className="w-full h-32 resize-none rounded-lg border-2 p-3"
//               placeholder="Tell us about your interview experience..."
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">📁 Upload Supporting Documents</label>
//             <input type="file" multiple onChange={handleFileChange} />
//           </div>
//           {error && <div className="text-red-500 text-sm">{error}</div>}
//           <button 
//             onClick={handleSubmit} 
//             disabled={loading} 
//             className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
//           >
//             {loading ? 'Submitting...' : '🚀 Submit Review'}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReviewModal;







// import React, { useState, useEffect } from 'react';
// import { Upload, X, Plus, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import API from '../Api/axioninstance';

// const ReviewModal = ({ onClose, isSelected }) => {
//   const navigate = useNavigate();
//   const [skills, setSkills] = useState([]);
//   const [newSkill, setNewSkill] = useState('');
//   const [experience, setExperience] = useState('');
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [showLoginPrompt, setShowLoginPrompt] = useState(false);

//   // Company info fields
//   const [companyName, setCompanyName] = useState('');
//   const [status, setStatus] = useState('Selected');
//   const [showReviewForm, setShowReviewForm] = useState(false); // 👈 controls second step

//   // Check authentication
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) setShowLoginPrompt(true);
//   }, []);

//   const handleAddSkill = () => {
//     if (newSkill.trim()) {
//       setSkills(prev => [...prev, newSkill.trim()]);
//       setNewSkill('');
//     }
//   };

//   const handleRemoveSkill = (index) => {
//     setSkills(prev => prev.filter((_, i) => i !== index));
//   };

//   const handleFileChange = (e) => {
//     const selectedFiles = [...e.target.files].filter(file => file.type === 'application/pdf');
//     if (selectedFiles.length > 0) {
//       setFiles(selectedFiles);
//     } else {
//       alert('Please upload only PDF files.');
//     }
//   };

//   const handleNext = () => {
//     if (!companyName.trim()) {
//       alert("Please enter company name!");
//       return;
//     }
//     setShowReviewForm(true); // 👈 show review section
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     const token = localStorage.getItem("token");
//     if (!token) {
//       setShowLoginPrompt(true);
//       return;
//     }

//     if (!skills.length || !experience.trim()) {
//       setError("Please fill out all required fields.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("companyName", companyName);
//     formData.append("status", status);
//     skills.forEach(skill => formData.append("skills[]", skill));
//     formData.append("experience", experience);
//     files.forEach(file => formData.append("documents", file));

//     try {
//       setLoading(true);
//       await API.post(`/review/create`, formData, {});
//       setShowSuccess(true);
//       setTimeout(() => {
//         setShowSuccess(false);
//         setSkills([]);
//         setExperience('');
//         setFiles([]);
//         setCompanyName('');
//         setStatus('Selected');
//         setShowReviewForm(false);
//         onClose();
//       }, 2000);
      
//     } catch (error) {
//       console.error("Error submitting review:", error);
//       setError(error.response?.data?.message || "Failed to submit review.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLoginRedirect = () => {
//     setShowLoginPrompt(false);
//     navigate("/student/login");
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 mt-20">
//       {/* Login Prompt */}
//       {showLoginPrompt && (
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           className="fixed inset-0 flex items-center justify-center z-50"
//         >
//           <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm w-full text-center">
//             <div className="flex justify-center mb-4">
//               <AlertCircle className="w-16 h-16 text-yellow-500" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 mb-2">Login Required</h3>
//             <p className="text-gray-600 mb-6">You need to login to submit a review.</p>
//             <div className="flex gap-4 justify-center">
//               <button
//                 onClick={() => setShowLoginPrompt(false)}
//                 className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleLoginRedirect}
//                 className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//               >
//                 Go to Login
//               </button>
//             </div>
//           </div>
//         </motion.div>
//       )}

//       {/* Success Popup */}
//       {showSuccess && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//           <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm text-center animate-bounce-in">
//             <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
//             <h3 className="text-2xl font-bold text-green-600 mb-2">Success!</h3>
//             <p className="text-gray-600 mb-4">Your review has been submitted successfully.</p>
//             <div className="w-full bg-green-100 h-2 rounded-full overflow-hidden">
//               <div className="bg-green-500 h-full animate-progress"></div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Card */}
//       <div className={`bg-white rounded-xl p-6 max-w-md w-full overflow-y-auto shadow-2xl border animate-slide-up ${(showSuccess || showLoginPrompt) ? 'opacity-30' : ''}`}>
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//             Company Review Form 🏢
//           </h2>
//           <button 
//             onClick={() => navigate("/")}
//             className="p-1 rounded-full hover:bg-gray-100 transition-all duration-300 hover:rotate-90"
//           >
//             <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
//           </button>
//         </div>

//         {/* Step 1: Company Card */}
//         {!showReviewForm && (
//           <motion.div
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="space-y-4"
//           >
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">🏢 Company Name</label>
//               <input
//                 type="text"
//                 value={companyName}
//                 onChange={(e) => setCompanyName(e.target.value)}
//                 className="w-full p-3 border rounded-md"
//                 placeholder="Enter company name"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">📋 Status</label>
//               <select
//                 value={status}
//                 onChange={(e) => setStatus(e.target.value)}
//                 className="w-full p-3 border rounded-md"
//               >
//                 <option value="Selected">Selected ✅</option>
//                 <option value="Rejected">Rejected ❌</option>
//               </select>
//             </div>

//             <button
//               onClick={handleNext}
//               className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg"
//             >
//               Next ➡️
//             </button>
//           </motion.div>
//         )}

//         {/* Step 2: Review Form */}
//         {showReviewForm && (
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.4 }}
//             className="mt-6 space-y-6"
//           >
//             <div className="bg-blue-50 p-3 rounded-lg border">
//               <p className="text-gray-800 font-semibold">
//                 Company: <span className="text-blue-700">{companyName}</span>
//               </p>
//               <p className="text-gray-700">Status: <b>{status}</b></p>
//             </div>

//             <div>
//               <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
//                 {isSelected ? '🚀 Skills That Helped You Get Selected' : '🔧 Skills To Improve'}
//               </h3>
//               <div className="flex gap-2 mb-2">
//                 <input
//                   type="text"
//                   value={newSkill}
//                   onChange={(e) => setNewSkill(e.target.value)}
//                   className="flex-1 rounded-lg border-gray-200 shadow-sm p-2"
//                   placeholder="Enter a skill..."
//                 />
//                 <button
//                   onClick={handleAddSkill}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//                 >
//                   <Plus className="w-4 h-4" />
//                 </button>
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 {skills.map((skill, index) => (
//                   <div key={index} className="bg-blue-50 px-3 py-1 rounded-full flex items-center gap-2">
//                     <span className="text-blue-700">{skill}</span>
//                     <button onClick={() => handleRemoveSkill(index)}>
//                       <Trash2 className="w-4 h-4 text-blue-500" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">📝 Share Your Experience</label>
//               <textarea 
//                 value={experience} 
//                 onChange={(e) => setExperience(e.target.value)} 
//                 className="w-full h-32 resize-none rounded-lg border-2 p-3"
//                 placeholder="Tell us about your interview experience..."
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">📁 Upload Supporting Documents</label>
//               <input type="file" multiple onChange={handleFileChange} />
//             </div>

//             {error && <div className="text-red-500 text-sm">{error}</div>}

//             <button 
//               onClick={handleSubmit} 
//               disabled={loading} 
//               className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
//             >
//               {loading ? 'Submitting...' : '🚀 Submit Review'}
//             </button>
//           </motion.div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReviewModal;











import React, { useState, useEffect } from 'react';
import { Upload, X, Plus, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import API from '../Api/axioninstance';

const ReviewModal = ({ onClose, isSelected }) => {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState('');
  const [experience, setExperience] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  // 🆕 Added state for company step visibility
  const [companyName, setCompanyName] = useState('');
  const [status, setStatus] = useState('Selected');
  const [showReviewFields, setShowReviewFields] = useState(false);

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setShowLoginPrompt(true);
    }
  }, []);

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setSkills(prev => [...prev, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (index) => {
    setSkills(prev => prev.filter((_, i) => i !== index));
  };

  const handleFileChange = (e) => {
    const selectedFiles = [...e.target.files].filter(file => file.type === 'application/pdf');
    if (selectedFiles.length > 0) {
      setFiles(selectedFiles);
    } else {
      alert('Please upload only PDF files.');
    }
  };

  const handleNext = () => {
    if (!companyName.trim()) {
      alert("Please enter company name!");
      return;
    }
    setShowReviewFields(true); // Show the rest of the review form
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const token = localStorage.getItem("token");
    if (!token) {
      setShowLoginPrompt(true);
      return;
    }

    if (!skills.length || !experience.trim()) {
      setError("Please fill out all required fields.");
      return;
    }

    const formData = new FormData();
    formData.append("companyName", companyName);
    formData.append("status", status);
    skills.forEach(skill => formData.append("skills[]", skill));
    formData.append("experience", experience);
    files.forEach(file => formData.append("documents", file));

    try {
      setLoading(true);
      await API.post(`/review/create`, formData, {});
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setSkills([]);
        setExperience('');
        setFiles([]);
        setCompanyName('');
        setStatus('Selected');
        setShowReviewFields(false);
        onClose();
      }, 2000);
      
    } catch (error) {
      console.error("Error submitting review:", error);
      setError(error.response?.data?.message || "Failed to submit review.");
    } finally {
      setLoading(false);
    }
  };

  const handleLoginRedirect = () => {
    setShowLoginPrompt(false);
    navigate("/student/login");
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 mt-20">
      {/* Login Prompt Popup */}
      {showLoginPrompt && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 flex items-center justify-center z-50"
        >
          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm w-full text-center">
            <div className="flex justify-center mb-4">
              <AlertCircle className="w-16 h-16 text-yellow-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Login Required</h3>
            <p className="text-gray-600 mb-6">You need to login to submit a review.</p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowLoginPrompt(false)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleLoginRedirect}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Go to Login
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm text-center animate-bounce-in">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-green-600 mb-2">Success!</h3>
            <p className="text-gray-600 mb-4">Your review has been submitted successfully.</p>
            <div className="w-full bg-green-100 h-2 rounded-full overflow-hidden">
              <div className="bg-green-500 h-full animate-progress"></div>
            </div>
          </div>
        </div>
      )}
      
      {/* Main Card (unchanged design) */}
      <div className={`bg-white rounded-xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto relative shadow-2xl border animate-slide-up ${(showSuccess || showLoginPrompt) ? 'opacity-30' : ''}`}>
        <div className="flex justify-center mb-4">
         <img 
  src="/image/2456038.jpg"
  alt="Company Logo"
  className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg hover:scale-105 transition"
/>

        </div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {isSelected ? 'Share Your Success Story 🌟' : 'Share Your Experience 💼'}
          </h2>
          <button 
            onClick={() => {navigate("/");}}
            className="p-1 rounded-full hover:bg-gray-100 transition-all duration-300 hover:rotate-90"
          >
            <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Company Info Card (always visible initially) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">🏢 Company Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full p-2 border rounded-md"
              placeholder="Enter company name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">📋 Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-2 border rounded-md"
            >
              <option value="Selected">Selected ✅</option>
              <option value="Rejected">Rejected ❌</option>
            </select>
          </div>

          {/* Show Next button until user confirms company */}
          {!showReviewFields && (
            <button
              onClick={handleNext}
              className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-md"
            >
              Next ➡️
            </button>
          )}

          {/* Review fields appear only after Next is clicked */}
          {showReviewFields && (
            <>
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  {isSelected ? '🚀 Skills That Helped You Get Selected' : '🔧 Skills To Improve'}
                </h3>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    className="flex-1 rounded-lg border-gray-200 shadow-sm p-2"
                    placeholder="Enter a skill..."
                  />
                  <button
                    onClick={handleAddSkill}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <div key={index} className="bg-blue-50 px-3 py-1 rounded-full flex items-center gap-2">
                      <span className="text-blue-700">{skill}</span>
                      <button onClick={() => handleRemoveSkill(index)}>
                        <Trash2 className="w-4 h-4 text-blue-500" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">📝 Share Your Experience</label>
                <textarea 
                  value={experience} 
                  onChange={(e) => setExperience(e.target.value)} 
                  className="w-full h-32 resize-none rounded-lg border-2 p-3"
                  placeholder="Tell us about your interview experience..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">📁 Upload Supporting Documents</label>
                <input type="file" multiple onChange={handleFileChange} />
              </div>
              {error && <div className="text-red-500 text-sm">{error}</div>}
              <button 
                onClick={handleSubmit} 
                disabled={loading} 
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                {loading ? 'Submitting...' : '🚀 Submit Review'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
