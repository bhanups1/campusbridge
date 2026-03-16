// // // // import React, { useEffect, useState } from "react";

// // // // const FacultyDashboard = () => {
// // // //   const [facultyData, setFacultyData] = useState({
// // // //     name: "",
// // // //     email: "",
// // // //     facultyId: "",
// // // //     department: "",
// // // //     phone:"",
// // // //     password: "",
// // // //     confirmPassword: "",
// // // //     profileImage: null,
// // // //   });

// // // //   const [loading, setLoading] = useState(true);

// // // //   useEffect(() => {
// // // //     const fetchFacultyData = async () => {
// // // //       try {
// // // //         const token = localStorage.getItem("facultyToken"); // ✅ match the saved key
// // // //         console.log("Sending token:", token);

// // // //         const response = await fetch("http://localhost:8082/api/faculty/me", {
// // // //           method: "GET",
// // // //           headers: {
// // // //             "Content-Type": "application/json",
// // // //             Authorization: `Bearer ${token}`, // Make sure token is correct
// // // //           },
// // // //         });

// // // //         if (!response.ok) {
// // // //           throw new Error(`HTTP error! status: ${response.status}`);
// // // //         }

// // // //         const data = await response.json();
// // // //         setFacultyData(data);
// // // //       } catch (error) {
// // // //         console.error("Error fetching faculty data:", error);
// // // //       } finally {
// // // //         setLoading(false);
// // // //       }
// // // //     };

// // // //     fetchFacultyData();
// // // //   }, []);

// // // //   if (loading) return <div>Loading...</div>;

// // // //   return (
// // // //     <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
// // // //       <h2 className="text-2xl font-semibold text-center mb-4">
// // // //         Faculty Dashboard
// // // //       </h2>
// // // //       <div className="flex flex-col items-center mb-4">
// // // //         {facultyData.profileImage ? (
// // // //           <img
// // // //             src={facultyData.profileImage}
// // // //             alt="Profile"
// // // //             className="w-24 h-24 rounded-full object-cover mb-2"
// // // //           />
// // // //         ) : (
// // // //           <div className="w-24 h-24 bg-gray-300 rounded-full mb-2 flex items-center justify-center text-gray-600">
// // // //             No Image
// // // //           </div>
// // // //         )}
// // // //         <p className="text-lg font-bold">{facultyData.name}</p>
// // // //       </div>
// // // //       <div className="space-y-2 text-gray-700">
// // // //         <p>
// // // //           <strong>Email:</strong> {facultyData.email}
// // // //         </p>
// // // //         <p>
// // // //           <strong>Faculty ID:</strong> {facultyData.facultyId}
// // // //         </p>
// // // //         <p>
// // // //           <strong>Department:</strong> {facultyData.department}
// // // //         </p>
// // // //         <p><strong>phone:{facultyData.phone}</strong></p>
// // // //         {/* Passwords usually shouldn't be shown, but added here since you requested it */}
// // // //         {/* <p>
// // // //           <strong>Password:</strong> {facultyData.password}
// // // //         </p>
// // // //         <p>
// // // //           <strong>Confirm Password:</strong> {facultyData.confirmPassword}
// // // //         </p> */}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default FacultyDashboard;



// // // import React, { useEffect, useState } from "react";
// // // import { ToastContainer, toast } from "react-toastify";
// // // import "react-toastify/dist/ReactToastify.css";

// // // const FacultyDashboard = () => {
// // //   const [facultyData, setFacultyData] = useState({
// // //     name: "",
// // //     email: "",
// // //     facultyId: "",
// // //     department: "",
// // //     phone: "",
// // //     profileImage: null,
// // //   });
// // //   const [editMode, setEditMode] = useState(false);
// // //   const [loading, setLoading] = useState(true);
// // //   const [imagePreview, setImagePreview] = useState("");
// // //   const [passwordData, setPasswordData] = useState({
// // //     currentPassword: "",
// // //     newPassword: "",
// // //     confirmNewPassword: "",
// // //   });
// // //   const [activeTab, setActiveTab] = useState("profile");

// // //   useEffect(() => {
// // //     const fetchFacultyData = async () => {
// // //       try {
// // //         const token = localStorage.getItem("facultyToken");
// // //         const response = await fetch("http://localhost:8082/api/faculty/me", {
// // //           method: "GET",
// // //           headers: {
// // //             "Content-Type": "application/json",
// // //             Authorization: `Bearer ${token}`,
// // //           },
// // //         });

// // //         if (!response.ok) {
// // //           throw new Error(`HTTP error! status: ${response.status}`);
// // //         }

// // //         const data = await response.json();
// // //         setFacultyData(data);
// // //         if (data.profileImage) {
// // //           setImagePreview(data.profileImage);
// // //         }
// // //       } catch (error) {
// // //         console.error("Error fetching faculty data:", error);
// // //         toast.error("Failed to load faculty data");
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchFacultyData();
// // //   }, []);

// // //   const handleInputChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFacultyData({
// // //       ...facultyData,
// // //       [name]: value,
// // //     });
// // //   };

// // //   const handlePasswordChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setPasswordData({
// // //       ...passwordData,
// // //       [name]: value,
// // //     });
// // //   };

// // //   const handleImageChange = (e) => {
// // //     const file = e.target.files[0];
// // //     if (file) {
// // //       setFacultyData({
// // //         ...facultyData,
// // //         profileImage: file,
// // //       });
      
// // //       const reader = new FileReader();
// // //       reader.onloadend = () => {
// // //         setImagePreview(reader.result);
// // //       };
// // //       reader.readAsDataURL(file);
// // //     }
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       const token = localStorage.getItem("facultyToken");
// // //       const formData = new FormData();
      
// // //       formData.append("name", facultyData.name);
// // //       formData.append("email", facultyData.email);
// // //       formData.append("phone", facultyData.phone);
// // //       formData.append("department", facultyData.department);
// // //       if (facultyData.profileImage instanceof File) {
// // //         formData.append("profileImage", facultyData.profileImage);
// // //       }

// // //       const response = await fetch("http://localhost:8082/api/faculty/update", {
// // //         method: "PUT",
// // //         headers: {
// // //           Authorization: `Bearer ${token}`,
// // //         },
// // //         body: formData,
// // //       });

// // //       if (!response.ok) {
// // //         throw new Error(`HTTP error! status: ${response.status}`);
// // //       }

// // //       const data = await response.json();
// // //       setFacultyData(data);
// // //       if (data.profileImage) {
// // //         setImagePreview(data.profileImage);
// // //       }
// // //       setEditMode(false);
// // //       toast.success("Profile updated successfully!");
// // //     } catch (error) {
// // //       console.error("Error updating faculty data:", error);
// // //       toast.error("Failed to update profile");
// // //     }
// // //   };

// // //   const handlePasswordSubmit = async (e) => {
// // //     e.preventDefault();
// // //     if (passwordData.newPassword !== passwordData.confirmNewPassword) {
// // //       toast.error("New passwords don't match");
// // //       return;
// // //     }

// // //     try {
// // //       const token = localStorage.getItem("facultyToken");
// // //       const response = await fetch("http://localhost:8082/api/faculty/change-password", {
// // //         method: "POST",
// // //         headers: {
// // //           "Content-Type": "application/json",
// // //           Authorization: `Bearer ${token}`,
// // //         },
// // //         body: JSON.stringify({
// // //           currentPassword: passwordData.currentPassword,
// // //           newPassword: passwordData.newPassword,
// // //         }),
// // //       });

// // //       if (!response.ok) {
// // //         const errorData = await response.json();
// // //         throw new Error(errorData.message || "Password change failed");
// // //       }

// // //       toast.success("Password changed successfully!");
// // //       setPasswordData({
// // //         currentPassword: "",
// // //         newPassword: "",
// // //         confirmNewPassword: "",
// // //       });
// // //     } catch (error) {
// // //       console.error("Error changing password:", error);
// // //       toast.error(error.message || "Failed to change password");
// // //     }
// // //   };

// // //   if (loading) {
// // //     return (
// // //       <div className="flex justify-center items-center h-screen">
// // //         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-gray-100">
// // //       <ToastContainer position="top-right" autoClose={5000} />
// // //       <div className="container mx-auto px-4 py-8">
// // //         <div className="flex flex-col md:flex-row gap-8">
// // //           {/* Sidebar */}
// // //           <div className="w-full md:w-64 bg-white rounded-lg shadow-md p-4">
// // //             <div className="flex flex-col items-center mb-6">
// // //               <div className="relative mb-4">
// // //                 {imagePreview ? (
// // //                   <img
// // //                     src={imagePreview}
// // //                     alt="Profile"
// // //                     className="w-24 h-24 rounded-full object-cover border-4 border-white shadow"
// // //                   />
// // //                 ) : (
// // //                   <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
// // //                     <svg
// // //                       xmlns="http://www.w3.org/2000/svg"
// // //                       className="h-12 w-12"
// // //                       fill="none"
// // //                       viewBox="0 0 24 24"
// // //                       stroke="currentColor"
// // //                     >
// // //                       <path
// // //                         strokeLinecap="round"
// // //                         strokeLinejoin="round"
// // //                         strokeWidth={2}
// // //                         d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
// // //                       />
// // //                     </svg>
// // //                   </div>
// // //                 )}
// // //                 {editMode && (
// // //                   <label
// // //                     htmlFor="profileImage"
// // //                     className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-1 cursor-pointer"
// // //                   >
// // //                     <svg
// // //                       xmlns="http://www.w3.org/2000/svg"
// // //                       className="h-5 w-5"
// // //                       viewBox="0 0 20 20"
// // //                       fill="currentColor"
// // //                     >
// // //                       <path
// // //                         fillRule="evenodd"
// // //                         d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z"
// // //                         clipRule="evenodd"
// // //                       />
// // //                     </svg>
// // //                     <input
// // //                       id="profileImage"
// // //                       type="file"
// // //                       accept="image/*"
// // //                       className="hidden"
// // //                       onChange={handleImageChange}
// // //                     />
// // //                   </label>
// // //                 )}
// // //               </div>
// // //               <h2 className="text-xl font-semibold">{facultyData.name}</h2>
// // //               <p className="text-gray-600">{facultyData.department}</p>
// // //             </div>

// // //             <nav className="space-y-2">
// // //               <button
// // //                 onClick={() => setActiveTab("profile")}
// // //                 className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
// // //                   activeTab === "profile"
// // //                     ? "bg-blue-100 text-blue-700 font-medium"
// // //                     : "text-gray-700 hover:bg-gray-100"
// // //                 }`}
// // //               >
// // //                 <div className="flex items-center">
// // //                   <svg
// // //                     xmlns="http://www.w3.org/2000/svg"
// // //                     className="h-5 w-5 mr-3"
// // //                     viewBox="0 0 20 20"
// // //                     fill="currentColor"
// // //                   >
// // //                     <path
// // //                       fillRule="evenodd"
// // //                       d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
// // //                       clipRule="evenodd"
// // //                     />
// // //                   </svg>
// // //                   Profile
// // //                 </div>
// // //               </button>
// // //               <button
// // //                 onClick={() => setActiveTab("password")}
// // //                 className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
// // //                   activeTab === "password"
// // //                     ? "bg-blue-100 text-blue-700 font-medium"
// // //                     : "text-gray-700 hover:bg-gray-100"
// // //                 }`}
// // //               >
// // //                 <div className="flex items-center">
// // //                   <svg
// // //                     xmlns="http://www.w3.org/2000/svg"
// // //                     className="h-5 w-5 mr-3"
// // //                     viewBox="0 0 20 20"
// // //                     fill="currentColor"
// // //                   >
// // //                     <path
// // //                       fillRule="evenodd"
// // //                       d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
// // //                       clipRule="evenodd"
// // //                     />
// // //                   </svg>
// // //                   Change Password
// // //                 </div>
// // //               </button>
// // //             </nav>
// // //           </div>

// // //           {/* Main Content */}
// // //           <div className="flex-1 bg-white rounded-lg shadow-md p-6">
// // //             {activeTab === "profile" && (
// // //               <div>
// // //                 <div className="flex justify-between items-center mb-6">
// // //                   <h2 className="text-2xl font-bold text-gray-800">Profile Information</h2>
// // //                   {!editMode ? (
// // //                     <button
// // //                       onClick={() => setEditMode(true)}
// // //                       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
// // //                     >
// // //                       <svg
// // //                         xmlns="http://www.w3.org/2000/svg"
// // //                         className="h-5 w-5 mr-2"
// // //                         viewBox="0 0 20 20"
// // //                         fill="currentColor"
// // //                       >
// // //                         <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
// // //                       </svg>
// // //                       Edit Profile
// // //                     </button>
// // //                   ) : (
// // //                     <div className="space-x-2">
// // //                       <button
// // //                         onClick={() => setEditMode(false)}
// // //                         className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
// // //                       >
// // //                         Cancel
// // //                       </button>
// // //                       <button
// // //                         onClick={handleSubmit}
// // //                         className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
// // //                       >
// // //                         Save Changes
// // //                       </button>
// // //                     </div>
// // //                   )}
// // //                 </div>

// // //                 {editMode ? (
// // //                   <form className="space-y-4">
// // //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// // //                       <div>
// // //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                           Full Name
// // //                         </label>
// // //                         <input
// // //                           type="text"
// // //                           name="name"
// // //                           value={facultyData.name}
// // //                           onChange={handleInputChange}
// // //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// // //                         />
// // //                       </div>
// // //                       <div>
// // //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                           Email
// // //                         </label>
// // //                         <input
// // //                           type="email"
// // //                           name="email"
// // //                           value={facultyData.email}
// // //                           onChange={handleInputChange}
// // //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// // //                           disabled
// // //                         />
// // //                       </div>
// // //                       <div>
// // //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                           Faculty ID
// // //                         </label>
// // //                         <input
// // //                           type="text"
// // //                           name="facultyId"
// // //                           value={facultyData.facultyId}
// // //                           onChange={handleInputChange}
// // //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// // //                           disabled
// // //                         />
// // //                       </div>
// // //                       <div>
// // //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                           Department
// // //                         </label>
// // //                         <input
// // //                           type="text"
// // //                           name="department"
// // //                           value={facultyData.department}
// // //                           onChange={handleInputChange}
// // //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// // //                         />
// // //                       </div>
// // //                       <div>
// // //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                           Phone Number
// // //                         </label>
// // //                         <input
// // //                           type="tel"
// // //                           name="phone"
// // //                           value={facultyData.phone}
// // //                           onChange={handleInputChange}
// // //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// // //                         />
// // //                       </div>
// // //                     </div>
// // //                   </form>
// // //                 ) : (
// // //                   <div className="space-y-4">
// // //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// // //                       <div>
// // //                         <h3 className="text-sm font-medium text-gray-500">Full Name</h3>
// // //                         <p className="mt-1 text-lg">{facultyData.name}</p>
// // //                       </div>
// // //                       <div>
// // //                         <h3 className="text-sm font-medium text-gray-500">Email</h3>
// // //                         <p className="mt-1 text-lg">{facultyData.email}</p>
// // //                       </div>
// // //                       <div>
// // //                         <h3 className="text-sm font-medium text-gray-500">Faculty ID</h3>
// // //                         <p className="mt-1 text-lg">{facultyData.facultyId}</p>
// // //                       </div>
// // //                       <div>
// // //                         <h3 className="text-sm font-medium text-gray-500">Department</h3>
// // //                         <p className="mt-1 text-lg">{facultyData.department}</p>
// // //                       </div>
// // //                       <div>
// // //                         <h3 className="text-sm font-medium text-gray-500">Phone Number</h3>
// // //                         <p className="mt-1 text-lg">{facultyData.phone || "Not provided"}</p>
// // //                       </div>
// // //                     </div>
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             )}

// // //             {activeTab === "password" && (
// // //               <div>
// // //                 <h2 className="text-2xl font-bold text-gray-800 mb-6">Change Password</h2>
// // //                 <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
// // //                   <div>
// // //                     <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                       Current Password
// // //                     </label>
// // //                     <input
// // //                       type="password"
// // //                       name="currentPassword"
// // //                       value={passwordData.currentPassword}
// // //                       onChange={handlePasswordChange}
// // //                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// // //                       required
// // //                     />
// // //                   </div>
// // //                   <div>
// // //                     <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                       New Password
// // //                     </label>
// // //                     <input
// // //                       type="password"
// // //                       name="newPassword"
// // //                       value={passwordData.newPassword}
// // //                       onChange={handlePasswordChange}
// // //                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// // //                       required
// // //                       minLength="6"
// // //                     />
// // //                   </div>
// // //                   <div>
// // //                     <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                       Confirm New Password
// // //                     </label>
// // //                     <input
// // //                       type="password"
// // //                       name="confirmNewPassword"
// // //                       value={passwordData.confirmNewPassword}
// // //                       onChange={handlePasswordChange}
// // //                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// // //                       required
// // //                       minLength="6"
// // //                     />
// // //                   </div>
// // //                   <button
// // //                     type="submit"
// // //                     className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-4"
// // //                   >
// // //                     Update Password
// // //                   </button>
// // //                 </form>
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default FacultyDashboard;


// // import React, { useEffect, useState } from "react";
// // import { ToastContainer, toast } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";
// // import { useNavigate } from "react-router-dom";

// // const FacultyDashboard = () => {
// //   const navigate = useNavigate();
// //   const [facultyData, setFacultyData] = useState({
// //     name: "",
// //     email: "",
// //     facultyId: "",
// //     department: "",
// //     phone: "",
// //     profileImage: null,
// //   });
// //   const [editMode, setEditMode] = useState(false);
// //   const [loading, setLoading] = useState(true);
// //   const [imagePreview, setImagePreview] = useState("");
// //   const [passwordData, setPasswordData] = useState({
// //     currentPassword: "",
// //     newPassword: "",
// //     confirmNewPassword: "",
// //   });
// //   const [activeTab, setActiveTab] = useState("profile");

// //   useEffect(() => {
// //     const fetchFacultyData = async () => {
// //       try {
// //         const token = localStorage.getItem("token");
// //         const response = await fetch("http://localhost:8082/api/faculty/me", {
// //           method: "GET",
// //           headers: {
// //             "Content-Type": "application/json",
// //             Authorization: `Bearer ${token}`,
// //           },
// //         });

// //         if (!response.ok) {
// //           throw new Error(`HTTP error! status: ${response.status}`);
// //         }

// //         const data = await response.json();
// //         setFacultyData(data);
// //         if (data.profileImage) {
// //           setImagePreview(data.profileImage);
// //         }
// //       } catch (error) {
// //         console.error("Error fetching faculty data:", error);
// //         toast.error("Failed to load faculty data");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchFacultyData();
// //   }, []);

// //   const handleLogout = () => {
// //     localStorage.removeItem("token");
// //     toast.success("Logged out successfully");
// //     navigate("/"); // Change to your faculty login route
// //   };

// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setFacultyData({
// //       ...facultyData,
// //       [name]: value,
// //     });
// //   };

// //   const handlePasswordChange = (e) => {
// //     const { name, value } = e.target;
// //     setPasswordData({
// //       ...passwordData,
// //       [name]: value,
// //     });
// //   };

// //   const handleImageChange = (e) => {
// //     const file = e.target.files[0];
// //     if (file) {
// //       setFacultyData({
// //         ...facultyData,
// //         profileImage: file,
// //       });
      
// //       const reader = new FileReader();
// //       reader.onloadend = () => {
// //         setImagePreview(reader.result);
// //       };
// //       reader.readAsDataURL(file);
// //     }
// //   };
// // const handleSubmit = async (e) => {
// //   e.preventDefault();

// //   try {
// //     const token = localStorage.getItem("token");
// //     const mongoId = facultyData._id; // get _id from loaded data

// //     const formData = new FormData();
// //     formData.append("name", facultyData.name);
// //     formData.append("email", facultyData.email);
// //     formData.append("phone", facultyData.phone);
// //     formData.append("department", facultyData.department);
// //     if (facultyData.facultyId) {
// //       formData.append("facultyId", facultyData.facultyId);
// //     }
// //     if (facultyData.profileImage instanceof File) {
// //       formData.append("profileImage", facultyData.profileImage);
// //     }

// //     const response = await fetch(`http://localhost:8082/api/faculty/update/${mongoId}`, {
// //       method: "PUT",
// //       headers: {
// //         Authorization: `Bearer ${token}`,
// //         // ❌ Do NOT set Content-Type here when using FormData
// //       },
// //       body: formData,
     
// //     });
    

// //     if (!response.ok) {
// //       throw new Error(`HTTP error! status: ${response.status}`);
// //     }

// //     const data = await response.json();
// //     setFacultyData(data.faculty); // assuming response has `{ faculty: { ... } }`
// //     if (data.faculty.profileImage) {
// //       setImagePreview(data.faculty.profileImage);
// //     }
// //     setEditMode(false);
// //     toast.success("Profile updated successfully!");
// //   } catch (error) {
// //     console.error("Error updating faculty data:", error);
// //     toast.error("Failed to update profile");
// //   }
// // };


// //   const handlePasswordSubmit = async (e) => {
// //     e.preventDefault();
// //     if (passwordData.newPassword !== passwordData.confirmNewPassword) {
// //       toast.error("New passwords don't match");
// //       return;
// //     }

// //     try {
// //       const token = localStorage.getItem("token");
// //       const response = await fetch("http://localhost:8082/api/faculty/change-password", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: JSON.stringify({
// //           currentPassword: passwordData.currentPassword,
// //           newPassword: passwordData.newPassword,
// //         }),
// //       });

// //       if (!response.ok) {
// //         const errorData = await response.json();
// //         throw new Error(errorData.message || "Password change failed");
// //       }

// //       toast.success("Password changed successfully!");
// //       setPasswordData({
// //         currentPassword: "",
// //         newPassword: "",
// //         confirmNewPassword: "",
// //       });
// //     } catch (error) {
// //       console.error("Error changing password:", error);
// //       toast.error(error.message || "Failed to change password");
// //     }
// //   };

// //   if (loading) {
// //     return (
// //       <div className="flex justify-center items-center h-screen">
// //         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-100 md:4">
// //       <ToastContainer position="top-right" autoClose={5000} />
// //       <div className="container mx-auto px-4 py-8">
// //         <div className="flex flex-col md:flex-row gap-8">
// //           {/* Sidebar */}
// //           <div className="w-full md:w-64 bg-white rounded-lg shadow-md p-4 flex flex-col">
// //             <div className="flex flex-col items-center mb-6">
// //               <div className="relative mb-4">
// //                 {imagePreview ? (
// //                   <img
// //                     src={imagePreview}
// //                     alt="Profile"
// //                     className="w-24 h-24 rounded-full object-cover border-4 border-white shadow"
// //                   />
// //                 ) : (
// //                   <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
// //                     <svg
// //                       xmlns="http://www.w3.org/2000/svg"
// //                       className="h-12 w-12"
// //                       fill="none"
// //                       viewBox="0 0 24 24"
// //                       stroke="currentColor"
// //                     >
// //                       <path
// //                         strokeLinecap="round"
// //                         strokeLinejoin="round"
// //                         strokeWidth={2}
// //                         d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
// //                       />
// //                     </svg>
// //                   </div>
// //                 )}
// //                 {editMode && (
// //                   <label
// //                     htmlFor="profileImage"
// //                     className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-1 cursor-pointer"
// //                   >
// //                     <svg
// //                       xmlns="http://www.w3.org/2000/svg"
// //                       className="h-5 w-5"
// //                       viewBox="0 0 20 20"
// //                       fill="currentColor"
// //                     >
// //                       <path
// //                         fillRule="evenodd"
// //                         d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z"
// //                         clipRule="evenodd"
// //                       />
// //                     </svg>
// //                     <input
// //                       id="profileImage"
// //                       type="file"
// //                       accept="image/*"
// //                       className="hidden"
// //                       onChange={handleImageChange}
// //                     />
// //                   </label>
// //                 )}
// //               </div>
// //               <h2 className="text-xl font-semibold">{facultyData.name}</h2>
// //               <p className="text-gray-600">{facultyData.department}</p>
// //             </div>

// //             <nav className="space-y-2 flex-grow">
// //               <button
// //                 onClick={() => setActiveTab("profile")}
// //                 className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
// //                   activeTab === "profile"
// //                     ? "bg-blue-100 text-blue-700 font-medium"
// //                     : "text-gray-700 hover:bg-gray-100"
// //                 }`}
// //               >
// //                 <div className="flex items-center">
// //                   <svg
// //                     xmlns="http://www.w3.org/2000/svg"
// //                     className="h-5 w-5 mr-3"
// //                     viewBox="0 0 20 20"
// //                     fill="currentColor"
// //                   >
// //                     <path
// //                       fillRule="evenodd"
// //                       d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
// //                       clipRule="evenodd"
// //                     />
// //                   </svg>
// //                   Profile
// //                 </div>
// //               </button>
// //               <button
// //                 onClick={() => setActiveTab("password")}
// //                 className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
// //                   activeTab === "password"
// //                     ? "bg-blue-100 text-blue-700 font-medium"
// //                     : "text-gray-700 hover:bg-gray-100"
// //                 }`}
// //               >
// //                 <div className="flex items-center">
// //                   <svg
// //                     xmlns="http://www.w3.org/2000/svg"
// //                     className="h-5 w-5 mr-3"
// //                     viewBox="0 0 20 20"
// //                     fill="currentColor"
// //                   >
// //                     <path
// //                       fillRule="evenodd"
// //                       d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
// //                       clipRule="evenodd"
// //                     />
// //                   </svg>
// //                   Change Password
// //                 </div>
// //               </button>
// //             </nav>

// //             {/* Logout Button */}
// //             <button
// //               onClick={handleLogout}
// //               className="mt-auto px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center w-full"
// //             >
// //               <svg
// //                 xmlns="http://www.w3.org/2000/svg"
// //                 className="h-5 w-5 mr-2"
// //                 viewBox="0 0 20 20"
// //                 fill="currentColor"
// //               >
// //                 <path
// //                   fillRule="evenodd"
// //                   d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z"
// //                   clipRule="evenodd"
// //                 />
// //               </svg>
// //               Logout
// //             </button>
// //           </div>

// //           {/* Main Content */}
// //           <div className="flex-1 bg-white rounded-lg shadow-md p-6">
// //             {activeTab === "profile" && (
// //               <div>
// //                 <div className="flex justify-between items-center mb-6">
// //                   <h2 className="text-2xl font-bold text-gray-800">Profile Information</h2>
// //                   {!editMode ? (
// //                     <button
// //                       onClick={() => setEditMode(true)}
// //                       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
// //                     >
// //                       <svg
// //                         xmlns="http://www.w3.org/2000/svg"
// //                         className="h-5 w-5 mr-2"
// //                         viewBox="0 0 20 20"
// //                         fill="currentColor"
// //                       >
// //                         <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
// //                       </svg>
// //                       Edit Profile
// //                     </button>
// //                   ) : (
// //                     <div className="space-x-2">
// //                       <button
// //                         onClick={() => setEditMode(false)}
// //                         className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
// //                       >
// //                         Cancel
// //                       </button>
// //                       <button
// //                         onClick={handleSubmit}
// //                         className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
// //                       >
// //                         Save Changes
// //                       </button>
// //                     </div>
// //                   )}
// //                 </div>

// //                 {editMode ? (
// //                   <form className="space-y-4">
// //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// //                           Full Name
// //                         </label>
// //                         <input
// //                           type="text"
// //                           name="name"
// //                           value={facultyData.name}
// //                           onChange={handleInputChange}
// //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// //                         />
// //                       </div>
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// //                           Email
// //                         </label>
// //                         <input
// //                           type="email"
// //                           name="email"
// //                           value={facultyData.email}
// //                           onChange={handleInputChange}
// //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// //                           disabled
// //                         />
// //                       </div>
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// //                           Faculty ID
// //                         </label>
// //                         <input
// //                           type="text"
// //                           name="facultyId"
// //                           value={facultyData.facultyId}
// //                           onChange={handleInputChange}
// //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// //                           disabled
// //                         />
// //                       </div>
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// //                           Department
// //                         </label>
// //                         <input
// //                           type="text"
// //                           name="department"
// //                           value={facultyData.department}
// //                           onChange={handleInputChange}
// //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// //                         />
// //                       </div>
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-1">
// //                           Phone Number
// //                         </label>
// //                         <input
// //                           type="tel"
// //                           name="phone"
// //                           value={facultyData.phone}
// //                           onChange={handleInputChange}
// //                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// //                         />
// //                       </div>
// //                     </div>
// //                   </form>
// //                 ) : (
// //                   <div className="space-y-4">
// //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //                       <div>
// //                         <h3 className="text-sm font-medium text-gray-500">Full Name</h3>
// //                         <p className="mt-1 text-lg">{facultyData.name}</p>
// //                       </div>
// //                       <div>
// //                         <h3 className="text-sm font-medium text-gray-500">Email</h3>
// //                         <p className="mt-1 text-lg">{facultyData.email}</p>
// //                       </div>
// //                       <div>
// //                         <h3 className="text-sm font-medium text-gray-500">Faculty ID</h3>
// //                         <p className="mt-1 text-lg">{facultyData.facultyId}</p>
// //                       </div>
// //                       <div>
// //                         <h3 className="text-sm font-medium text-gray-500">Department</h3>
// //                         <p className="mt-1 text-lg">{facultyData.department}</p>
// //                       </div>
// //                       <div>
// //                         <h3 className="text-sm font-medium text-gray-500">Phone Number</h3>
// //                         <p className="mt-1 text-lg">{facultyData.phone || "Not provided"}</p>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 )}
// //               </div>
// //             )}

// //             {activeTab === "password" && (
// //               <div>
// //                 <h2 className="text-2xl font-bold text-gray-800 mb-6">Change Password</h2>
// //                 <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
// //                   <div>
// //                     <label className="block text-sm font-medium text-gray-700 mb-1">
// //                       Current Password
// //                     </label>
// //                     <input
// //                       type="password"
// //                       name="currentPassword"
// //                       value={passwordData.currentPassword}
// //                       onChange={handlePasswordChange}
// //                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// //                       required
// //                     />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-medium text-gray-700 mb-1">
// //                       New Password
// //                     </label>
// //                     <input
// //                       type="password"
// //                       name="newPassword"
// //                       value={passwordData.newPassword}
// //                       onChange={handlePasswordChange}
// //                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// //                       required
// //                       minLength="6"
// //                     />
// //                   </div>
// //                   <div>
// //                     <label className="block text-sm font-medium text-gray-700 mb-1">
// //                       Confirm New Password
// //                     </label>
// //                     <input
// //                       type="password"
// //                       name="confirmNewPassword"
// //                       value={passwordData.confirmNewPassword}
// //                       onChange={handlePasswordChange}
// //                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
// //                       required
// //                       minLength="6"
// //                     />
// //                   </div>
// //                   <button
// //                     type="submit"
// //                     className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-4"
// //                   >
// //                     Update Password
// //                   </button>
// //                 </form>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default FacultyDashboard;












// import React, { useEffect, useState } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { useNavigate } from "react-router-dom";

// const FacultyDashboard = () => {
//   const navigate = useNavigate();
//   const [facultyData, setFacultyData] = useState({
//     name: "",
//     email: "",
//     facultyId: "",
//     department: "",
//     phone: "",
//     profileImage: null,
//   });
//   const [editMode, setEditMode] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [imagePreview, setImagePreview] = useState("");
//   const [passwordData, setPasswordData] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmNewPassword: "",
//   });
//   const [activeTab, setActiveTab] = useState("profile");
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   useEffect(() => {
//     const fetchFacultyData = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const response = await fetch("http://localhost:8082/api/faculty/me", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }

//         const data = await response.json();
//         setFacultyData(data);
//         if (data.profileImage) {
//           setImagePreview(data.profileImage);
//         }
//       } catch (error) {
//         console.error("Error fetching faculty data:", error);
//         toast.error("Failed to load faculty data");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFacultyData();
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     toast.success("Logged out successfully");
//     navigate("/faculty-login");
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFacultyData({
//       ...facultyData,
//       [name]: value,
//     });
//   };

//   const handlePasswordChange = (e) => {
//     const { name, value } = e.target;
//     setPasswordData({
//       ...passwordData,
//       [name]: value,
//     });
//   };

  

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const token = localStorage.getItem("token");
//       const mongoId = facultyData._id;

//       const formData = new FormData();
//       formData.append("name", facultyData.name);
//       formData.append("email", facultyData.email);
//       formData.append("phone", facultyData.phone);
//       formData.append("department", facultyData.department);
//       if (facultyData.facultyId) {
//         formData.append("facultyId", facultyData.facultyId);
//       }
//       if (facultyData.profileImage instanceof File) {
//         formData.append("profileImage", facultyData.profileImage);
//       }

//       const response = await fetch(`http://localhost:8082/api/faculty/update/${mongoId}`, {
//         method: "PUT",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: formData,
//       });
      

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       setFacultyData(data.faculty);
//       if (data.faculty.profileImage) {
//         setImagePreview(data.faculty.profileImage);
//       }
//       setEditMode(false);
//       toast.success("Profile updated successfully!");
//     } catch (error) {
//       console.error("Error updating faculty data:", error);
//       toast.error("Failed to update profile");
//     }
//   };

//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();
//     if (passwordData.newPassword !== passwordData.confirmNewPassword) {
//       toast.error("New passwords don't match");
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch("http://localhost:8082/api/faculty/change-password", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           currentPassword: passwordData.currentPassword,
//           newPassword: passwordData.newPassword,
//         }),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || "Password change failed");
//       }

//       toast.success("Password changed successfully!");
//       setPasswordData({
//         currentPassword: "",
//         newPassword: "",
//         confirmNewPassword: "",
//       });
//     } catch (error) {
//       console.error("Error changing password:", error);
//       toast.error(error.message || "Failed to change password");
//     }
//   };

//   const handleDeleteProfile = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch(`http://localhost:8082/api/faculty/delete/${facultyData._id}`, {
//         method: "DELETE",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       localStorage.removeItem("token");
//       toast.success("Profile deleted successfully");
//       navigate("/");
//     } catch (error) {
//       console.error("Error deleting profile:", error);
//       toast.error("Failed to delete profile");
//     } finally {
//       setShowDeleteModal(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 md:4">
//       <ToastContainer position="top-right" autoClose={5000} />
      
//       {/* Delete Confirmation Modal */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-md">
//             <h3 className="text-xl font-bold text-red-600 mb-4">Delete Account</h3>
//             <p className="mb-4">
//               Are you sure you want to delete your account? This action cannot be undone.
//               All your data will be permanently removed.
//             </p>
//             <div className="flex justify-end space-x-3">
//               <button
//                 onClick={() => setShowDeleteModal(false)}
//                 className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleDeleteProfile}
//                 className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-700"
//               >
//                 Delete Account
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="container mx-auto px-4 py-8">
//         <div className="flex flex-col md:flex-row  md: mt-4 gap-8">
//           {/* Sidebar */}
//           <div className="w-full md:w-64 bg-white rounded-lg shadow-md p-4 flex flex-col">
//             <div className="flex flex-col items-center mb-6">
//               <div className="relative mb-4">
//                 {imagePreview ? (
//                   <img
//                     src={imagePreview}
//                     alt="Profile"
//                     className="w-24 h-24 rounded-full object-cover border-4 border-white shadow"
//                   />
//                 ) : (
//                   <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-12 w-12"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                       />
//                     </svg>
//                   </div>
//                 )}
//                 <label
//                   htmlFor="profileImage"
//                   className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-1 cursor-pointer"
//                 >
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-5 w-5"
//                     viewBox="0 0 20 20"
//                     fill="currentColor"
//                   >
//                     <path
//                       fillRule="evenodd"
//                       d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                   <input
//                     id="profileImage"
//                     type="file"
//                     accept="image/*"
//                     className="hidden"
                   
//                   />
//                 </label>
//               </div>
//               <h2 className="text-xl font-semibold">{facultyData.name}</h2>
//               <p className="text-gray-600">{facultyData.department}</p>
//             </div>

//             <nav className="space-y-2 flex-grow">
//               <button
//                 onClick={() => setActiveTab("profile")}
//                 className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
//                   activeTab === "profile"
//                     ? "bg-blue-100 text-blue-700 font-medium"
//                     : "text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 <div className="flex items-center">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-5 w-5 mr-3"
//                     viewBox="0 0 20 20"
//                     fill="currentColor"
//                   >
//                     <path
//                       fillRule="evenodd"
//                       d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                   Profile
//                 </div>
//               </button>
//               <button
//                 onClick={() => setActiveTab("password")}
//                 className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
//                   activeTab === "password"
//                     ? "bg-blue-100 text-blue-700 font-medium"
//                     : "text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 <div className="flex items-center">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-5 w-5 mr-3"
//                     viewBox="0 0 20 20"
//                     fill="currentColor"
//                   >
//                     <path
//                       fillRule="evenodd"
//                       d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                   Change Password
//                 </div>
//               </button>
//               <button
//                 onClick={() => setShowDeleteModal(true)}
//                 className={`w-full text-left px-4 py-2 rounded-lg transition-colors text-red-700 hover:bg-red-100`}
//               >
//                 <div className="flex items-center">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-5 w-5 mr-3"
//                     viewBox="0 0 20 20"
//                     fill="currentColor"
//                   >
//                     <path
//                       fillRule="evenodd"
//                       d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                   Delete Account
//                 </div>
//               </button>
//             </nav>

//             {/* Logout Button */}
//             <button
//               onClick={handleLogout}
//               className="mt-auto px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center w-full"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5 mr-2"
//                 viewBox="0 0 20 20"
//                 fill="currentColor"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//               Logout
//             </button>
//           </div>

//           {/* Main Content */}
//           <div className="flex-1 bg-white rounded-lg shadow-md p-6">
//             {activeTab === "profile" && (
//               <div>
//                 <div className="flex justify-between items-center mb-6">
//                   <h2 className="text-2xl font-bold text-gray-800">Profile Information</h2>
//                   {!editMode ? (
//                     <button
//                       onClick={() => setEditMode(true)}
//                       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
//                     >
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="h-5 w-5 mr-2"
//                         viewBox="0 0 20 20"
//                         fill="currentColor"
//                       >
//                         <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
//                       </svg>
//                       Edit Profile
//                     </button>
//                   ) : (
//                     <div className="space-x-2">
//                       <button
//                         onClick={() => setEditMode(false)}
//                         className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
//                       >
//                         Cancel
//                       </button>
//                       <button
//                         onClick={handleSubmit}
//                         className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
//                       >
//                         Save Changes
//                       </button>
//                     </div>
//                   )}
//                 </div>

//                 {editMode ? (
//                   <form className="space-y-4">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Full Name
//                         </label>
//                         <input
//                           type="text"
//                           name="name"
//                           value={facultyData.name}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Email
//                         </label>
//                         <input
//                           type="email"
//                           name="email"
//                           value={facultyData.email}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                           disabled
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Faculty ID
//                         </label>
//                         <input
//                           type="text"
//                           name="facultyId"
//                           value={facultyData.facultyId}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                           disabled
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Department
//                         </label>
//                         <input
//                           type="text"
//                           name="department"
//                           value={facultyData.department}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Phone Number
//                         </label>
//                         <input
//                           type="tel"
//                           name="phone"
//                           value={facultyData.phone}
//                           onChange={handleInputChange}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                         />
//                       </div>
//                     </div>
//                   </form>
//                 ) : (
//                   <div className="space-y-4">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                       <div>
//                         <h3 className="text-sm font-medium text-gray-500">Full Name</h3>
//                         <p className="mt-1 text-lg">{facultyData.name}</p>
//                       </div>
//                       <div>
//                         <h3 className="text-sm font-medium text-gray-500">Email</h3>
//                         <p className="mt-1 text-lg">{facultyData.email}</p>
//                       </div>
//                       <div>
//                         <h3 className="text-sm font-medium text-gray-500">Faculty ID</h3>
//                         <p className="mt-1 text-lg">{facultyData.facultyId}</p>
//                       </div>
//                       <div>
//                         <h3 className="text-sm font-medium text-gray-500">Department</h3>
//                         <p className="mt-1 text-lg">{facultyData.department}</p>
//                       </div>
//                       <div>
//                         <h3 className="text-sm font-medium text-gray-500">Phone Number</h3>
//                         <p className="mt-1 text-lg">{facultyData.phone || "Not provided"}</p>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}

//             {activeTab === "password" && (
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-800 mb-6">Change Password</h2>
//                 <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Current Password
//                     </label>
//                     <input
//                       type="password"
//                       name="currentPassword"
//                       value={passwordData.currentPassword}
//                       onChange={handlePasswordChange}
//                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       New Password
//                     </label>
//                     <input
//                       type="password"
//                       name="newPassword"
//                       value={passwordData.newPassword}
//                       onChange={handlePasswordChange}
//                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                       required
//                       minLength="6"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Confirm New Password
//                     </label>
//                     <input
//                       type="password"
//                       name="confirmNewPassword"
//                       value={passwordData.confirmNewPassword}
//                       onChange={handlePasswordChange}
//                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                       required
//                       minLength="6"
//                     />
//                   </div>
//                   <button
//                     type="submit"
//                     className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-4"
//                   >
//                     Update Password
//                   </button>
//                 </form>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FacultyDashboard;





import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import API from "../Api/axioninstance";

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const [facultyData, setFacultyData] = useState({
    name: "",
    email: "",
    facultyId: "",
    department: "",
    phone: "",
    profileImage: null,
  });

      const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [imagePreview, setImagePreview] = useState("");
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [activeTab, setActiveTab] = useState("profile");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const fetchFacultyData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await API.get(`/faculty/me`, {
         
        });

        
        const data = await response.data;
        console.log(data);
        
        setFacultyData(data);
        if (data.profileImage) {
          setImagePreview(data.profileImage);
        }
      } catch (error) {
        console.error("Error fetching faculty data:", error);
        toast.error("Failed to load faculty data");
      } finally {
        setLoading(false);
      }
    };

    fetchFacultyData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFacultyData({
      ...facultyData,
      [name]: value,
    });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFacultyData({
        ...facultyData,
        profileImage: file,
      });

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const mongoId = facultyData._id;

      const formData = new FormData();
      formData.append("name", facultyData.name);
      formData.append("email", facultyData.email);
      formData.append("phone", facultyData.phone);
      formData.append("department", facultyData.department);
      if (facultyData.facultyId) {
        formData.append("facultyId", facultyData.facultyId);
      }
      if (facultyData.profileImage instanceof File) {
        formData.append("profileImage", facultyData.profileImage);
      }

      const response = await fetch(`${baseUrl}/faculty/update/${mongoId}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      

     
      const data = await response.json();
      setFacultyData(data.faculty);
      if (data.faculty.profileImage) {
        setImagePreview(data.faculty.profileImage);
      }
      setEditMode(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating faculty data:", error);
      toast.error("Failed to update profile");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      toast.error("New passwords don't match");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${baseUrl}/faculty/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        }),
      });

      
      toast.success("Password changed successfully!");
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
    } catch (error) {
      console.error("Error changing password:", error);
      toast.error(error.message || "Failed to change password");
    }
  };

  const handleDeleteProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${baseUrl}/faculty/delete/${facultyData._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

     

      localStorage.removeItem("token");
      toast.success("Profile deleted successfully");
      navigate("/");
    } catch (error) {
      console.error("Error deleting profile:", error);
      toast.error("Failed to delete profile");
    } finally {
      setShowDeleteModal(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer position="top-right" autoClose={5000} />
      
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Delete Account</h3>
                  <p className="mt-1 text-gray-500">
                    Are you sure you want to delete your account? This action cannot be undone.
                    All your data will be permanently removed.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteProfile}
                  className="px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md: mt-4 gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-64 bg-white rounded-xl shadow-sm p-5 flex flex-col">
            <div className="flex flex-col items-center mb-6">
              <div className="relative mb-4">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
                <label className="absolute bottom-1 right-1 bg-white border border-gray-300 rounded-full p-1.5 cursor-pointer shadow-sm hover:bg-gray-50">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
              </div>
              <h2 className="text-lg font-semibold text-gray-800">{facultyData.name}</h2>
              <p className="text-sm text-gray-600">{facultyData.department}</p>
            </div>

            <nav className="space-y-1 flex-grow">
              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center ${
                  activeTab === "profile"
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                Profile
              </button>
              <button
                onClick={() => setActiveTab("password")}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center ${
                  activeTab === "password"
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                Change Password
              </button>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center text-gray-600 hover:bg-red-50 hover:text-red-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Delete Account
              </button>
            </nav>

            <button
              onClick={handleLogout}
              className="mt-6 px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center w-full"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
              </svg>
              Logout
            </button>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm p-6">
              {activeTab === "profile" && (
                <div>
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-800">Profile Information</h2>
                      <p className="text-sm text-gray-500 mt-1">Manage your personal details and preferences</p>
                    </div>
                    {!editMode ? (
                      <button
                        onClick={() => setEditMode(true)}
                        className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center text-sm font-medium"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                        Edit Profile
                      </button>
                    ) : (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setEditMode(false)}
                          className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleSubmit}
                          className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                          Save Changes
                        </button>
                      </div>
                    )}
                  </div>

                  {editMode ? (
                    <form className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-600 mb-2">
                            Full Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={facultyData.name}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-600 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={facultyData.email}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 border border-gray-200 bg-gray-50 rounded-lg cursor-not-allowed"
                            disabled
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-600 mb-2">
                            Faculty ID
                          </label>
                          <input
                            type="text"
                            name="facultyId"
                            value={facultyData.facultyId}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 border border-gray-200 bg-gray-50 rounded-lg cursor-not-allowed"
                            disabled
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-600 mb-2">
                            Department
                          </label>
                          <input
                            type="text"
                            name="department"
                            value={facultyData.department}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-600 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={facultyData.phone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider">Full Name</h3>
                          <p className="mt-1 text-gray-900 font-medium">{facultyData.name}</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider">Email</h3>
                          <p className="mt-1 text-gray-900 font-medium">{facultyData.email}</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider">Faculty ID</h3>
                          <p className="mt-1 text-gray-900 font-medium">{facultyData.facultyId}</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider">Department</h3>
                          <p className="mt-1 text-gray-900 font-medium">{facultyData.department}</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider">Phone Number</h3>
                          <p className="mt-1 text-gray-900 font-medium">
                            {facultyData.phone || <span className="text-gray-400">Not provided</span>}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "password" && (
                <div>
                  <div className="mb-8">
                    <h2 className="text-xl font-semibold text-gray-800">Change Password</h2>
                    <p className="text-sm text-gray-500 mt-1">Secure your account with a new password</p>
                  </div>
                  <form onSubmit={handlePasswordSubmit} className="space-y-5 max-w-lg">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-2">
                        Current Password
                      </label>
                      <input
                        type="password"
                        name="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
                        placeholder="••••••••"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-2">
                        New Password
                      </label>
                      <input
                        type="password"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
                        minLength="6"
                        placeholder="••••••••"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-2">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        name="confirmNewPassword"
                        value={passwordData.confirmNewPassword}
                        onChange={handlePasswordChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
                        minLength="6"
                        placeholder="••••••••"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Update Password
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;