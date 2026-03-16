



// // import { useState, useEffect } from "react";
// // import axios from "axios";

// // const Profile = () => {
// //   const [user, setUser] = useState(null);
// //   const [userReviews, setUserReviews] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [editingReviewId, setEditingReviewId] = useState(null);
// //   const [updatedExperience, setUpdatedExperience] = useState("");
// //   const [updatedSkills, setUpdatedSkills] = useState([]);
// //   const [updatedDocuments, setUpdatedDocuments] = useState([]);

  
// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const token = localStorage.getItem("token");
// //         if (!token) return console.warn("No token found.");
// //         const headers = { Authorization: `Bearer ${token}` };

// //         const { data: currentUser } = await axios.get("http://localhost:8082/api/auth/profile", { headers });
// //         setUser(currentUser);
// //         if (!currentUser?._id) throw new Error("Invalid user data received");

// //         const { data: reviewsResponse } = await axios.get(
// //           `http://localhost:8082/api/review/user/${currentUser._id}`,
// //           { headers }
// //         );
// //         setUserReviews(reviewsResponse.reviews || []);
// //       } catch (err) {
// //         console.error("Error fetching profile data:", err);
// //         setError("Failed to load profile. Please try again later.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchData();
// //   }, []);

// //   const handleDelete = async (reviewId) => {
// //     try {
// //       const token = localStorage.getItem("token");
// //       const headers = { Authorization: `Bearer ${token}` };
// //       await axios.delete(`http://localhost:8082/api/review/delete/${reviewId}`, { headers });
// //       setUserReviews(userReviews.filter((review) => review._id !== reviewId));
// //     } catch (err) {
// //       console.error("Error deleting review:", err);
// //     }
// //   };

// //   const handleEdit = (review) => {
// //     setEditingReviewId(review._id);
// //     setUpdatedExperience(review.experience);
// //     setUpdatedSkills([...review.skills]); // Copy skills array directly
// //     setUpdatedDocuments([...(review.documents || [])]);
// //   };

// //   const handleSkillChange = (index, value) => {
// //     const newSkills = [...updatedSkills];
// //     newSkills[index] = value;
// //     setUpdatedSkills(newSkills);
// //   };

// //   const addSkill = () => {
// //     setUpdatedSkills([...updatedSkills, ""]); // Add an empty skill input
// //   };

// //   const removeSkill = (index) => {
// //     setUpdatedSkills(updatedSkills.filter((_, i) => i !== index));
// //   };

// //   const handleDocumentChange = (e) => {
// //     const files = Array.from(e.target.files);
// //     setUpdatedDocuments((prevDocs) => [...prevDocs, ...files]);
// //   };

// //   const removeDocument = (index) => {
// //     setUpdatedDocuments((prevDocs) => prevDocs.filter((_, i) => i !== index));
// //   };

// //   const handleUpdate = async (reviewId) => {
// //     if (!updatedExperience.trim() || updatedSkills.length === 0) {
// //       alert("Experience and skills cannot be empty.");
// //       return;
// //     }

// //     try {
// //       const token = localStorage.getItem("token");
// //       const headers = { Authorization: `Bearer ${token}` };

// //       const formData = new FormData();
// //       formData.append("experience", updatedExperience);
// //       formData.append("skills", JSON.stringify(updatedSkills)); // Send skills as JSON string
// //       updatedDocuments.forEach((doc, index) => {
// //         if (doc instanceof File) {
// //           formData.append("documents", doc); // Append new files
// //         } else {
// //           formData.append(`existingDocs[${index}]`, JSON.stringify(doc)); // Keep existing docs
// //         }
// //       });

// //       const { data } = await axios.put(
// //         `http://localhost:5000/api/review/update/${reviewId}`,
// //         formData,
// //         { headers: { ...headers, "Content-Type": "multipart/form-data" } }
// //       );

// //       setUserReviews(userReviews.map((review) => (review._id === reviewId ? data.review : review)));
// //       setEditingReviewId(null);
// //     } catch (err) {
// //       console.error("Error updating review:", err);
// //     }
// //   };

// //   if (loading) return <div className="text-center mt-20">Loading...</div>;
// //   if (error) return <div className="text-center mt-20 text-red-500">{error}</div>;

// //   return (
// //     <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-10 px-4">
// //       <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md text-center">
// //         <img
// //           src={user?.profileImage || "/default-profile.png"}
// //           alt="Profile"
// //           className="h-24 w-24 rounded-full border-4 border-gray-200 shadow-md"
// //         />
// //         <h1 className="text-2xl font-bold mt-3 text-gray-800">{user?.username}</h1>
// //         <p className="text-gray-600">{user?.email}</p>
// //       </div>

// //       <div className="mt-8 w-full max-w-3xl px-4">
// //         <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Reviews</h2>
// //         {userReviews.length > 0 ? (
// //           <ul className="space-y-4">
// //             {userReviews.map((review) => (
// //               <li key={review._id} className="bg-white p-4 rounded-lg shadow-md">
// //                 {editingReviewId === review._id ? (
// //                   <>
// //                     <textarea
// //                       value={updatedExperience}
// //                       onChange={(e) => setUpdatedExperience(e.target.value)}
// //                       className="w-full p-2 border rounded-md"
// //                     />
// //                     <div className="mt-2">
// //                       <h4 className="text-lg font-semibold text-green-600">Skills</h4>
// //                       <div className="flex flex-col gap-2 mt-1">
// //                         {updatedSkills.map((skill, index) => (
// //                           <div key={index} className="flex items-center space-x-2">
// //                             <input
// //                               value={skill}
// //                               onChange={(e) => handleSkillChange(index, e.target.value)}
// //                               className="border rounded-md p-1 text-sm flex-1"
// //                             />
// //                             <button
// //                               onClick={() => removeSkill(index)}
// //                               className="text-red-500 hover:text-red-700"
// //                             >
// //                               Remove
// //                             </button>
// //                           </div>
// //                         ))}
// //                         <button
// //                           onClick={addSkill}
// //                           className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 mt-2"
// //                         >
// //                           Add Skill
// //                         </button>
// //                       </div>
// //                     </div>
// //                     <div className="mt-2">
// //                       <h4 className="text-lg font-semibold text-gray-800">Documents</h4>
// //                       <div className="mt-1">
// //                         {updatedDocuments.map((doc, index) => (
// //                           <div key={index} className="flex items-center space-x-2 mt-1">
// //                             <span>{doc.filename || doc.name}</span>
// //                             <button
// //                               onClick={() => removeDocument(index)}
// //                               className="text-red-500 hover:text-red-700"
// //                             >
// //                               Remove
// //                             </button>
// //                           </div>
// //                         ))}
// //                         <input
// //                           type="file"
// //                           multiple
// //                           accept=".pdf"
// //                           onChange={handleDocumentChange}
// //                           className="mt-2"
// //                         />
// //                       </div>
// //                     </div>
// //                     <div className="mt-2 flex space-x-4">
// //                       <button
// //                         onClick={() => handleUpdate(review._id)}
// //                         className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
// //                       >
// //                         Save
// //                       </button>
// //                       <button
// //                         onClick={() => setEditingReviewId(null)}
// //                         className="bg-gray-400 text-white px-3 py-1 rounded-md hover:bg-gray-500"
// //                       >
// //                         Cancel
// //                       </button>
// //                     </div>
// //                   </>
// //                 ) : (
// //                   <>
// //                     <p className="text-gray-700 mt-1 bg-gray-100 p-2 rounded-md">{review.experience}</p>

// //                     {review.skills?.length > 0 && (
// //                       <div className="mt-2">
// //                         <h4 className="text-lg font-semibold text-green-600">Skills</h4>
// //                         <div className="flex flex-wrap gap-2 mt-1">
// //                           {review.skills.map((skill, index) => (
// //                             <span
// //                               key={index}
// //                               className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
// //                             >
// //                               {skill}
// //                             </span>
// //                           ))}
// //                         </div>
// //                       </div>
// //                     )}

// //                     {review.documents && review.documents.length > 0 && (
// //                       <div className="mt-3">
// //                         <h4 className="text-lg font-semibold text-gray-800">Attached PDFs</h4>
// //                         <div className="mt-2">
// //                           {review.documents.map((doc) => (
// //                             <div key={doc._id} className="mt-1">
// //                               <a
// //                                 href={doc.url}
// //                                 target="_blank"
// //                                 rel="noopener noreferrer"
// //                                 className="text-blue-500 underline"
// //                               >
// //                                 {doc.filename}
// //                               </a>
// //                             </div>
// //                           ))}
// //                         </div>
// //                       </div>
// //                     )}

// //                     <div className="mt-2 flex space-x-4">
// //                       <button
// //                         onClick={() => handleEdit(review)}
// //                         className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600"
// //                       >
// //                         Edit
// //                       </button>
// //                       <button
// //                         onClick={() => handleDelete(review._id)}
// //                         className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
// //                       >
// //                         Delete
// //                       </button>
// //                     </div>
// //                   </>
// //                 )}
// //               </li>
// //             ))}
// //           </ul>
// //         ) : (
// //           <p className="text-gray-500">No reviews found.</p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Profile;






// // // import { useState, useEffect } from "react";
// // // import axios from "axios";

// // // const Profile = () => {
// // //   const [user, setUser] = useState(null);
// // //   const [userReviews, setUserReviews] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);
// // //   const [editingReviewId, setEditingReviewId] = useState(null);
// // //   const [updatedExperience, setUpdatedExperience] = useState("");
// // //   const [updatedSkills, setUpdatedSkills] = useState([]);
// // //   const [updatedDocuments, setUpdatedDocuments] = useState([]);

// // //   const [editingProfile, setEditingProfile] = useState(false);
// // //   const [updatedUsername, setUpdatedUsername] = useState("");
// // //   const [updatedProfileImage, setUpdatedProfileImage] = useState(null);

// // //   useEffect(() => {
// // //     const fetchData = async () => {
// // //       try {
// // //         const token = localStorage.getItem("token");
// // //         if (!token) return console.warn("No token found.");
// // //         const headers = { Authorization: `Bearer ${token}` };

// // //         const { data: currentUser } = await axios.get("http://localhost:8082/api/auth/profile", { headers });
// // //         setUser(currentUser);
// // //         if (!currentUser?._id) throw new Error("Invalid user data received");

// // //         const { data: reviewsResponse } = await axios.get(
// // //           `http://localhost:8082/api/review/user/${currentUser._id}`,
// // //           { headers }
// // //         );
// // //         setUserReviews(reviewsResponse.reviews || []);
// // //       } catch (err) {
// // //         console.error("Error fetching profile data:", err);
// // //         setError("Failed to load profile. Please try again later.");
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };
// // //     fetchData();
// // //   }, []);

// // //   const handleDelete = async (reviewId) => {
// // //     try {
// // //       const token = localStorage.getItem("token");
// // //       const headers = { Authorization: `Bearer ${token}` };
// // //       await axios.delete(`http://localhost:8082/api/review/delete/${reviewId}`, { headers });
// // //       setUserReviews(userReviews.filter((review) => review._id !== reviewId));
// // //     } catch (err) {
// // //       console.error("Error deleting review:", err);
// // //     }
// // //   };

// // //   const handleEdit = (review) => {
// // //     setEditingReviewId(review._id);
// // //     setUpdatedExperience(review.experience);
// // //     setUpdatedSkills([...review.skills]);
// // //     setUpdatedDocuments([...(review.documents || [])]);
// // //   };

// // //   const handleSkillChange = (index, value) => {
// // //     const newSkills = [...updatedSkills];
// // //     newSkills[index] = value;
// // //     setUpdatedSkills(newSkills);
// // //   };

// // //   const addSkill = () => {
// // //     setUpdatedSkills([...updatedSkills, ""]);
// // //   };

// // //   const removeSkill = (index) => {
// // //     setUpdatedSkills(updatedSkills.filter((_, i) => i !== index));
// // //   };

// // //   const handleDocumentChange = (e) => {
// // //     const files = Array.from(e.target.files);
// // //     setUpdatedDocuments((prevDocs) => [...prevDocs, ...files]);
// // //   };

// // //   const removeDocument = (index) => {
// // //     setUpdatedDocuments((prevDocs) => prevDocs.filter((_, i) => i !== index));
// // //   };

// // //   const handleUpdate = async (reviewId) => {
// // //     if (!updatedExperience.trim() || updatedSkills.length === 0) {
// // //       alert("Experience and skills cannot be empty.");
// // //       return;
// // //     }

// // //     try {
// // //       const token = localStorage.getItem("token");
// // //       const headers = { Authorization: `Bearer ${token}` };

// // //       const formData = new FormData();
// // //       formData.append("experience", updatedExperience);
// // //       formData.append("skills", JSON.stringify(updatedSkills));
// // //       updatedDocuments.forEach((doc, index) => {
// // //         if (doc instanceof File) {
// // //           formData.append("documents", doc);
// // //         } else {
// // //           formData.append(`existingDocs[${index}]`, JSON.stringify(doc));
// // //         }
// // //       });

// // //       const { data } = await axios.put(
// // //         `http://localhost:8082/api/review/update/${reviewId}`,
// // //         formData,
// // //         { headers: { ...headers, "Content-Type": "multipart/form-data" } }
// // //       );

// // //       setUserReviews(userReviews.map((review) => (review._id === reviewId ? data.review : review)));
// // //       setEditingReviewId(null);
// // //     } catch (err) {
// // //       console.error("Error updating review:", err);
// // //     }
// // //   };

// // //   const handleProfileUpdate = async () => {
// // //     try {
// // //       const token = localStorage.getItem("token");
// // //       const headers = { Authorization: `Bearer ${token}` };

// // //       const formData = new FormData();
// // //       formData.append("username", updatedUsername);
// // //       if (updatedProfileImage) formData.append("profileImage", updatedProfileImage);

// // //       const { data } = await axios.put(
// // //         "http://localhost:8082/api/auth/update-profile",
// // //         formData,
// // //         {
// // //           headers: {
// // //             ...headers,
// // //             "Content-Type": "multipart/form-data",
// // //           },
// // //         }
// // //       );
// // //       setUser(data.user);
// // //       setEditingProfile(false);
// // //     } catch (err) {
// // //       console.error("Profile update failed", err);
// // //       alert("Failed to update profile.");
// // //     }
// // //   };

// // //   const handleProfileDelete = async () => {
// // //     if (!window.confirm("Are you sure you want to delete your profile?")) return;
// // //     try {
// // //       const token = localStorage.getItem("token");
// // //       const headers = { Authorization: `Bearer ${token}` };
// // //       await axios.delete("http://localhost:8082/api/auth/delete-profile", { headers });
// // //       localStorage.removeItem("token");
// // //       window.location.href = "/login";
// // //     } catch (err) {
// // //       console.error("Error deleting profile", err);
// // //       alert("Failed to delete profile.");
// // //     }
// // //   };

// // //   if (loading) return <div className="text-center mt-20">Loading...</div>;
// // //   if (error) return <div className="text-center mt-20 text-red-500">{error}</div>;

// // //   return (
// // //     <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-10 px-4">
// // //       <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md text-center">
// // //         {editingProfile ? (
// // //           <>
// // //             <input
// // //               type="text"
// // //               value={updatedUsername}
// // //               onChange={(e) => setUpdatedUsername(e.target.value)}
// // //               className="border p-2 rounded-md w-full mb-2"
// // //               placeholder="Update username"
// // //             />
// // //             <input
// // //               type="file"
// // //               accept="image/*"
// // //               onChange={(e) => setUpdatedProfileImage(e.target.files[0])}
// // //               className="mb-2"
// // //             />
// // //             <div className="flex justify-center gap-3">
// // //               <button
// // //                 onClick={handleProfileUpdate}
// // //                 className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
// // //               >
// // //                 Save
// // //               </button>
// // //               <button
// // //                 onClick={() => setEditingProfile(false)}
// // //                 className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
// // //               >
// // //                 Cancel
// // //               </button>
// // //             </div>
// // //           </>
// // //         ) : (
// // //           <>
// // //             <img
// // //               src={user?.profileImage || "/default-profile.png"}
// // //               alt="Profile"
// // //               className="h-24 w-24 rounded-full border-4 border-gray-200 shadow-md"
// // //             />
// // //             <h1 className="text-2xl font-bold mt-3 text-gray-800">{user?.username}</h1>
// // //             <p className="text-gray-600">{user?.email}</p>
// // //             <div className="mt-4 flex justify-center gap-3">
// // //               <button
// // //                 onClick={() => {
// // //                   setEditingProfile(true);
// // //                   setUpdatedUsername(user?.username || "");
// // //                 }}
// // //                 className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
// // //               >
// // //                 Edit Profile
// // //               </button>
// // //               <button
// // //                 onClick={handleProfileDelete}
// // //                 className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
// // //               >
// // //                 Delete Profile
// // //               </button>
// // //             </div>
// // //           </>
// // //         )}
// // //       </div>

// // //       <div className="mt-8 w-full max-w-3xl px-4">
// // //         <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Reviews</h2>
// // //         {userReviews.length > 0 ? (
// // //           <ul className="space-y-4">
// // //             {userReviews.map((review) => (
// // //               <li key={review._id} className="bg-white p-4 rounded-lg shadow-md">
// // //                 {editingReviewId === review._id ? (
// // //                   <>
// // //                     <textarea
// // //                       value={updatedExperience}
// // //                       onChange={(e) => setUpdatedExperience(e.target.value)}
// // //                       className="w-full p-2 border rounded-md"
// // //                     />
// // //                     <div className="mt-2">
// // //                       <h4 className="text-lg font-semibold text-green-600">Skills</h4>
// // //                       <div className="flex flex-col gap-2 mt-1">
// // //                         {updatedSkills.map((skill, index) => (
// // //                           <div key={index} className="flex items-center space-x-2">
// // //                             <input
// // //                               value={skill}
// // //                               onChange={(e) => handleSkillChange(index, e.target.value)}
// // //                               className="border rounded-md p-1 text-sm flex-1"
// // //                             />
// // //                             <button
// // //                               onClick={() => removeSkill(index)}
// // //                               className="text-red-500 hover:text-red-700"
// // //                             >
// // //                               Remove
// // //                             </button>
// // //                           </div>
// // //                         ))}
// // //                         <button
// // //                           onClick={addSkill}
// // //                           className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 mt-2"
// // //                         >
// // //                           Add Skill
// // //                         </button>
// // //                       </div>
// // //                     </div>
// // //                     <div className="mt-2">
// // //                       <h4 className="text-lg font-semibold text-gray-800">Documents</h4>
// // //                       <div className="mt-1">
// // //                         {updatedDocuments.map((doc, index) => (
// // //                           <div key={index} className="flex items-center space-x-2 mt-1">
// // //                             <span>{doc.filename || doc.name}</span>
// // //                             <button
// // //                               onClick={() => removeDocument(index)}
// // //                               className="text-red-500 hover:text-red-700"
// // //                             >
// // //                               Remove
// // //                             </button>
// // //                           </div>
// // //                         ))}
// // //                         <input
// // //                           type="file"
// // //                           multiple
// // //                           accept=".pdf"
// // //                           onChange={handleDocumentChange}
// // //                           className="mt-2"
// // //                         />
// // //                       </div>
// // //                     </div>
// // //                     <div className="mt-2 flex space-x-4">
// // //                       <button
// // //                         onClick={() => handleUpdate(review._id)}
// // //                         className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
// // //                       >
// // //                         Save
// // //                       </button>
// // //                       <button
// // //                         onClick={() => setEditingReviewId(null)}
// // //                         className="bg-gray-400 text-white px-3 py-1 rounded-md hover:bg-gray-500"
// // //                       >
// // //                         Cancel
// // //                       </button>
// // //                     </div>
// // //                   </>
// // //                 ) : (
// // //                   <>
// // //                     <p className="text-gray-700 mt-1 bg-gray-100 p-2 rounded-md">{review.experience}</p>
// // //                     {review.skills?.length > 0 && (
// // //                       <div className="mt-2">
// // //                         <h4 className="text-lg font-semibold text-green-600">Skills</h4>
// // //                         <div className="flex flex-wrap gap-2 mt-1">
// // //                           {review.skills.map((skill, index) => (
// // //                             <span
// // //                               key={index}
// // //                               className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
// // //                             >
// // //                               {skill}
// // //                             </span>
// // //                           ))}
// // //                         </div>
// // //                       </div>
// // //                     )}
// // //                     {review.documents && review.documents.length > 0 && (
// // //                       <div className="mt-3">
// // //                         <h4 className="text-lg font-semibold text-gray-800">Attached PDFs</h4>
// // //                         <div className="mt-2">
// // //                           {review.documents.map((doc) => (
// // //                             <div key={doc._id} className="mt-1">
// // //                               <a
// // //                                 href={doc.url}
// // //                                 target="_blank"
// // //                                 rel="noopener noreferrer"
// // //                                 className="text-blue-500 underline"
// // //                               >
// // //                                 {doc.filename}
// // //                               </a>
// // //                             </div>
// // //                           ))}
// // //                         </div>
// // //                       </div>
// // //                     )}
// // //                     <div className="mt-2 flex space-x-4">
// // //                       <button
// // //                         onClick={() => handleEdit(review)}
// // //                         className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600"
// // //                       >
// // //                         Edit
// // //                       </button>
// // //                       <button
// // //                         onClick={() => handleDelete(review._id)}
// // //                         className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
// // //                       >
// // //                         Delete
// // //                       </button>
// // //                     </div>
// // //                   </>
// // //                 )}
// // //               </li>
// // //             ))}
// // //           </ul>
// // //         ) : (
// // //           <p className="text-gray-500">No reviews found.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Profile;


















// // import { useState, useEffect } from "react";
// // import axios from "axios";

// // const Profile = () => {
// //   const [user, setUser] = useState(null);
// //   const [userReviews, setUserReviews] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [editingReviewId, setEditingReviewId] = useState(null);
// //   const [updatedExperience, setUpdatedExperience] = useState("");
// //   const [updatedSkills, setUpdatedSkills] = useState([]);
// //   const [updatedDocuments, setUpdatedDocuments] = useState([]);

// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const token = localStorage.getItem("token");
// //         if (!token) return console.warn("No token found.");
// //         const headers = { Authorization: `Bearer ${token}` };

// //         const { data: currentUser } = await axios.get("http://localhost:8082/api/auth/profile", { headers });
// //         setUser(currentUser);
// //         if (!currentUser?._id) throw new Error("Invalid user data received");

// //         const { data: reviewsResponse } = await axios.get(
// //           `http://localhost:8082/api/review/user/${currentUser._id}`,
// //           { headers }
// //         );
// //         setUserReviews(reviewsResponse.reviews || []);
// //       } catch (err) {
// //         console.error("Error fetching profile data:", err);
// //         setError("Failed to load profile. Please try again later.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchData();
// //   }, []);

// // const handleDeleteProfile = async () => {
// //   if (!window.confirm("Are you sure you want to permanently delete your profile and all data?")) {
// //     return;
// //   }

// //   try {
// //     const token = localStorage.getItem("token");
// //     const headers = { 
// //       Authorization: `Bearer ${token}`,
// //       "Content-Type": "application/json"
// //     };

// //     // Get the current user ID (you might need to adjust this based on your user state)
// //     const userId = user?._id; // Make sure your user state has the _id
    
// //     if (!userId) {
// //       throw new Error("User ID not found");
// //     }

    
// //     await axios.delete(`http://localhost:8082/api/auth/delete/${userId}`, { headers });

// //     // await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/auth/delete/${userId}`);

    
// //     // Clear local storage and redirect
// //     localStorage.removeItem("token");
// //     window.location.href = "/login";
    
// //   } catch (err) {
// //     console.error("Delete profile error:", err);
// //     alert(
// //       err.response?.data?.message ||
// //       "Failed to delete profile. Please check with the administrator."
// //     );
// //   }
// // };
  

// //   const handleDelete = async (reviewId) => {
// //     try {
// //       const token = localStorage.getItem("token");
// //       const headers = { Authorization: `Bearer ${token}` };
// //       await axios.delete(`http://localhost:8082/api/review/delete/${reviewId}`, { headers });
// //       setUserReviews(userReviews.filter((review) => review._id !== reviewId));
// //     } catch (err) {
// //       console.error("Error deleting review:", err);
// //     }
// //   };

// //   const handleEdit = (review) => {
// //     setEditingReviewId(review._id);
// //     setUpdatedExperience(review.experience);
// //     setUpdatedSkills([...review.skills]); // Copy skills array directly
// //     setUpdatedDocuments([...(review.documents || [])]);
// //   };

// //   const handleSkillChange = (index, value) => {
// //     const newSkills = [...updatedSkills];
// //     newSkills[index] = value;
// //     setUpdatedSkills(newSkills);
// //   };

// //   const addSkill = () => {
// //     setUpdatedSkills([...updatedSkills, ""]); // Add an empty skill input
// //   };

// //   const removeSkill = (index) => {
// //     setUpdatedSkills(updatedSkills.filter((_, i) => i !== index));
// //   };

// //   const handleDocumentChange = (e) => {
// //     const files = Array.from(e.target.files);
// //     setUpdatedDocuments((prevDocs) => [...prevDocs, ...files]);
// //   };

// //   const removeDocument = (index) => {
// //     setUpdatedDocuments((prevDocs) => prevDocs.filter((_, i) => i !== index));
// //   };

// //   const handleUpdate = async (reviewId) => {
// //     if (!updatedExperience.trim() || updatedSkills.length === 0) {
// //       alert("Experience and skills cannot be empty.");
// //       return;
// //     }

// //     try {
// //       const token = localStorage.getItem("token");
// //       const headers = { Authorization: `Bearer ${token}` };

// //       const formData = new FormData();
// //       formData.append("experience", updatedExperience);
// //       formData.append("skills", JSON.stringify(updatedSkills)); // Send skills as JSON string
// //       updatedDocuments.forEach((doc, index) => {
// //         if (doc instanceof File) {
// //           formData.append("documents", doc); // Append new files
// //         } else {
// //           formData.append(`existingDocs[${index}]`, JSON.stringify(doc)); // Keep existing docs
// //         }
// //       });

// //       const { data } = await axios.put(
// //         `http://localhost:8082/api/review/update/${reviewId}`,
// //         formData,
// //         { headers: { ...headers, "Content-Type": "multipart/form-data" } }
// //       );

// //       setUserReviews(userReviews.map((review) => (review._id === reviewId ? data.review : review)));
// //       setEditingReviewId(null);
// //     } catch (err) {
// //       console.error("Error updating review:", err);
// //     }
// //   };

// //   if (loading) return <div className="text-center mt-20">Loading...</div>;
// //   if (error) return <div className="text-center mt-20 text-red-500">{error}</div>;

// //   return (
// //     <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-10 px-4">
// //       <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md text-center">
// //         <img
// //           src={user?.profileImage || "/default-profile.png"}
// //           alt="Profile"
// //           className="h-24 w-24 rounded-full border-4 border-gray-200 shadow-md"
// //         />
// //         <h1 className="text-2xl font-bold mt-3 text-gray-800">{user?.username}</h1>
// //         <p className="text-gray-600">{user?.email}</p>
        
// //         {/* Add Delete Profile Button */}
// //         <button
// //           onClick={handleDeleteProfile}
// //           className="mt-4 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors"
// //         >
// //           Delete My Profile
// //         </button>
// //       </div>

// //       <div className="mt-8 w-full max-w-3xl px-4">
// //         <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Reviews</h2>
// //         {userReviews.length > 0 ? (
// //           <ul className="space-y-4">
// //             {userReviews.map((review) => (
// //               <li key={review._id} className="bg-white p-4 rounded-lg shadow-md">
// //                 {editingReviewId === review._id ? (
// //                   <>
// //                     <textarea
// //                       value={updatedExperience}
// //                       onChange={(e) => setUpdatedExperience(e.target.value)}
// //                       className="w-full p-2 border rounded-md"
// //                     />
// //                     <div className="mt-2">
// //                       <h4 className="text-lg font-semibold text-green-600">Skills</h4>
// //                       <div className="flex flex-col gap-2 mt-1">
// //                         {updatedSkills.map((skill, index) => (
// //                           <div key={index} className="flex items-center space-x-2">
// //                             <input
// //                               value={skill}
// //                               onChange={(e) => handleSkillChange(index, e.target.value)}
// //                               className="border rounded-md p-1 text-sm flex-1"
// //                             />
// //                             <button
// //                               onClick={() => removeSkill(index)}
// //                               className="text-red-500 hover:text-red-700"
// //                             >
// //                               Remove
// //                             </button>
// //                           </div>
// //                         ))}
// //                         <button
// //                           onClick={addSkill}
// //                           className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 mt-2"
// //                         >
// //                           Add Skill
// //                         </button>
// //                       </div>
// //                     </div>
// //                     <div className="mt-2">
// //                       <h4 className="text-lg font-semibold text-gray-800">Documents</h4>
// //                       <div className="mt-1">
// //                         {updatedDocuments.map((doc, index) => (
// //                           <div key={index} className="flex items-center space-x-2 mt-1">
// //                             <span>{doc.filename || doc.name}</span>
// //                             <button
// //                               onClick={() => removeDocument(index)}
// //                               className="text-red-500 hover:text-red-700"
// //                             >
// //                               Remove
// //                             </button>
// //                           </div>
// //                         ))}
// //                         <input
// //                           type="file"
// //                           multiple
// //                           accept=".pdf"
// //                           onChange={handleDocumentChange}
// //                           className="mt-2"
// //                         />
// //                       </div>
// //                     </div>
// //                     <div className="mt-2 flex space-x-4">
// //                       <button
// //                         onClick={() => handleUpdate(review._id)}
// //                         className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
// //                       >
// //                         Save
// //                       </button>
// //                       <button
// //                         onClick={() => setEditingReviewId(null)}
// //                         className="bg-gray-400 text-white px-3 py-1 rounded-md hover:bg-gray-500"
// //                       >
// //                         Cancel
// //                       </button>
// //                     </div>
// //                   </>
// //                 ) : (
// //                   <>
// //                     <p className="text-gray-700 mt-1 bg-gray-100 p-2 rounded-md">{review.experience}</p>

// //                     {review.skills?.length > 0 && (
// //                       <div className="mt-2">
// //                         <h4 className="text-lg font-semibold text-green-600">Skills</h4>
// //                         <div className="flex flex-wrap gap-2 mt-1">
// //                           {review.skills.map((skill, index) => (
// //                             <span
// //                               key={index}
// //                               className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
// //                             >
// //                               {skill}
// //                             </span>
// //                           ))}
// //                         </div>
// //                       </div>
// //                     )}

// //                     {review.documents && review.documents.length > 0 && (
// //                       <div className="mt-3">
// //                         <h4 className="text-lg font-semibold text-gray-800">Attached PDFs</h4>
// //                         <div className="mt-2">
// //                           {review.documents.map((doc) => (
// //                             <div key={doc._id} className="mt-1">
// //                               <a
// //                                 href={doc.url}
// //                                 target="_blank"
// //                                 rel="noopener noreferrer"
// //                                 className="text-blue-500 underline"
// //                               >
// //                                 {doc.filename}
// //                               </a>
// //                             </div>
// //                           ))}
// //                         </div>
// //                       </div>
// //                     )}

// //                     <div className="mt-2 flex space-x-4">
// //                       <button
// //                         onClick={() => handleEdit(review)}
// //                         className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600"
// //                       >
// //                         Edit
// //                       </button>
// //                       <button
// //                         onClick={() => handleDelete(review._id)}
// //                         className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
// //                       >
// //                         Delete
// //                       </button>
// //                     </div>
// //                   </>
// //                 )}
// //               </li>
// //             ))}
// //           </ul>
// //         ) : (
// //           <p className="text-gray-500">No reviews found.</p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Profile;










// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// import { 
//   FiEdit, 
//   FiTrash2, 
//   FiUpload, 
//   FiX, 
//   FiPlus, 
//   FiUser, 
//   FiFileText, 
//   FiSettings, 
//   FiLogOut,
//   FiMenu,
//   FiChevronDown,
//   FiChevronUp,
//   FiSave,
//   FiCheck,
//   FiAlertCircle
// } from "react-icons/fi";
// import API from "../Api/axioninstance";

// const Profile = () => {
//   // State declarations
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [userReviews, setUserReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(null);
//   const [editingReviewId, setEditingReviewId] = useState(null);
//   const [updatedExperience, setUpdatedExperience] = useState("");
//   const [updatedSkills, setUpdatedSkills] = useState([]);
//   const [updatedDocuments, setUpdatedDocuments] = useState([]);
//   const [activeTab, setActiveTab] = useState("reviews");
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [mobileAccordionOpen, setMobileAccordionOpen] = useState(null);
  
//   // Settings state
//   const [currentPassword, setCurrentPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [profileImage, setProfileImage] = useState(null);
//   const [previewImage, setPreviewImage] = useState("");
//   const [isUpdating, setIsUpdating] = useState(false);

//   const baseUrl = import.meta.env.VITE_API_BASE_URL;

//   // Fetch user data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) {
//           window.location.href = "/login";
//           return;
//         }
        

//         const { data: currentUser } = await API.get(
//           `/auth/profile`, 
      
//         );
        
//         setUser(currentUser);
//         if (!currentUser?._id) throw new Error("Invalid user data received");

//         const { data: reviewsResponse } = await API.get(
//           `/review/user/${currentUser._id}`,
    
//         );
        
//         setUserReviews(reviewsResponse.reviews || []);
//         setPreviewImage(currentUser.profileImage || "");
//       } catch (err) {
//         console.error("Error fetching profile data:", err);
//         setError(err.response?.data?.message || "Failed to load profile. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };
    
//     fetchData();
//   }, []);

//   // Handlers
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     window.location.href = "/";
//   };

//   const handleDeleteProfile = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const headers = {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json",
//       };

//       const userId = user?._id;
//       if (!userId) throw new Error("User ID not found");

//       await API.delete(`/auth/delete/${userId}`);
//       handleLogout();
//     } catch (err) {
//       console.error("Delete profile error:", err);
//       setError(
//         err.response?.data?.message || "Failed to delete profile. Please check with the administrator."
//       );
//     } finally {
//       setShowDeleteModal(false);
//     }
//   };

//   const handleDeleteReview = async (reviewId) => {
//     try {
//       const token = localStorage.getItem("token");
//       await API.delete(`/review/delete/${reviewId}`);
//       setUserReviews(userReviews.filter((review) => review._id !== reviewId));
//       setSuccess("Review deleted successfully");
//     } catch (err) {
//       console.error("Error deleting review:", err);
//       setError(err.response?.data?.message || "Failed to delete review. Please try again.");
//     }
//   };

//   const handleEditReview = (review) => {
//     setEditingReviewId(review._id);
//     setUpdatedExperience(review.experience);
//     setUpdatedSkills([...review.skills]);
//     setUpdatedDocuments([...(review.documents || [])]);
//   };

//   const handleSkillChange = (index, value) => {
//     const newSkills = [...updatedSkills];
//     newSkills[index] = value;
//     setUpdatedSkills(newSkills);
//   };

//   const addSkill = () => setUpdatedSkills([...updatedSkills, ""]);
//   const removeSkill = (index) => setUpdatedSkills(updatedSkills.filter((_, i) => i !== index));
  
//   const handleDocumentChange = (e) => {
//     const files = Array.from(e.target.files);
//     setUpdatedDocuments((prevDocs) => [...prevDocs, ...files]);
//   };
  
//   const removeDocument = (index) =>
//     setUpdatedDocuments((prevDocs) => prevDocs.filter((_, i) => i !== index));

//   const handleUpdateReview = async (reviewId) => {
//     if (!updatedExperience.trim() || updatedSkills.length === 0) {
//       setError("Experience and at least one skill are required.");
//       return;
//     }

//     try {
//       setIsUpdating(true);
//       const token = localStorage.getItem("token");
//       const headers = { Authorization: `Bearer ${token}` };

//       const formData = new FormData();
//       formData.append("experience", updatedExperience);
//       formData.append("skills", JSON.stringify(updatedSkills));
      
//       updatedDocuments.forEach((doc, index) => {
//         if (doc instanceof File) {
//           formData.append("documents", doc);
//         } else {
//           formData.append(`existingDocs[${index}]`, JSON.stringify(doc));
//         }
//       });

//       const { data } = await API.put(
//         `/review/update/${reviewId}`,
//         formData,
      
//       );

//       setUserReviews(userReviews.map((review) => 
//         review._id === reviewId ? data.review : review
//       ));
//       setEditingReviewId(null);
//       setSuccess("Review updated successfully");
//       setError(null);
//     } catch (err) {
//       console.error("Error updating review:", err);
//       setError(err.response?.data?.message || "Failed to update review.");
//     } finally {
//       setIsUpdating(false);
//     }
//   };

//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//   };

//   const toggleAccordion = (id) => {
//     setMobileAccordionOpen(mobileAccordionOpen === id ? null : id);
//   };

//   // Settings handlers
//   const handlePasswordChange = async (e) => {
//     e.preventDefault();
//     if (newPassword !== confirmPassword) {
//       setError("New passwords don't match");
//       return;
//     }

//     try {
//       setIsUpdating(true);
//       const token = localStorage.getItem("token");
//       const headers = { Authorization: `Bearer ${token}` };

//       await API.put(
//         `$/auth/change-password`,
//         { currentPassword, newPassword },
//       );

//       setSuccess("Password changed successfully");
//       setError(null);
//       setCurrentPassword("");
//       setNewPassword("");
//       setConfirmPassword("");
//     } catch (err) {
//       console.error("Password change error:", err);
//       setError(err.response?.data?.message || "Failed to change password");
//     } finally {
//       setIsUpdating(false);
//     }
//   };

//   const handleProfileImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setProfileImage(file);
//       setPreviewImage(URL.createObjectURL(file));
//     }
//   };

//   const updateProfileImage = async () => {
//     if (!profileImage) return;

//     try {
//       setIsUpdating(true);
//       const token = localStorage.getItem("token");
//       const headers = { Authorization: `Bearer ${token}` };

//       const formData = new FormData();
//       formData.append("profileImage", profileImage);

//       const { data } = await API.put(
//         `/auth/profile-image`,
//         formData,
//         { headers: { ...headers, "Content-Type": "multipart/form-data" } }
//       );

//       setUser(data.user);
//       setSuccess("Profile image updated successfully");
//       setError(null);
//       setProfileImage(null);
//     } catch (err) {
//       console.error("Profile image update error:", err);
//       setError(err.response?.data?.message || "Failed to update profile image");
//     } finally {
//       setIsUpdating(false);
//     }
//   };

//   // Render functions
//   const renderOverviewTab = () => (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
//       <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
//         <h3 className="text-base font-medium text-gray-700 mb-1">Total Reviews</h3>
//         <p className="text-2xl font-bold text-blue-600">{userReviews.length}</p>
//       </div>
      
//       <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
//         <h3 className="text-base font-medium text-gray-700 mb-1">Skills</h3>
//         <div className="flex flex-wrap gap-1 mt-1">
//           {Array.from(new Set(userReviews.flatMap(review => review.skills)))
//             .slice(0, 3)
//             .map((skill, idx) => (
//               <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs">
//                 {skill}
//               </span>
//             ))}
//           {userReviews.flatMap(review => review.skills).length > 3 && (
//             <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
//               +{new Set(userReviews.flatMap(review => review.skills)).size - 3} more
//             </span>
//           )}
//         </div>
//       </div>
      
//       <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
//         <h3 className="text-base font-medium text-gray-700 mb-1">Recent Activity</h3>
//         {userReviews.length > 0 ? (
//           <p className="text-gray-600 text-sm">
//             Last review: {new Date(userReviews[0].updatedAt).toLocaleDateString()}
//           </p>
//         ) : (
//           <p className="text-gray-600 text-sm">No recent activity</p>
//         )}
//       </div>
//     </div>
//   );

//   const renderReviewsTab = () => (
//     <section>
//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-2">
//         <h2 className="text-xl font-semibold text-gray-800">Your Reviews</h2>
     




// <button 
//   onClick={() => navigate("/review")} 
//   className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg flex items-center justify-center text-sm sm:text-base"
// >
//   <FiPlus className="mr-1" />
//   Add New Review
// </button>
//       </div>

//       {userReviews.length > 0 ? (
//         <div className="space-y-3">
//           {userReviews.map((review) => (
//             <div key={review._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
//               {editingReviewId === review._id ? (
//                 <div className="space-y-3">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
//                     <textarea
//                       value={updatedExperience}
//                       onChange={(e) => setUpdatedExperience(e.target.value)}
//                       className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
//                       rows={3}
//                     />
//                   </div>
                  
//                   <div>
//                     <div className="flex justify-between items-center mb-1">
//                       <label className="block text-sm font-medium text-gray-700">Skills</label>
//                       <button
//                         onClick={addSkill}
//                         className="text-blue-500 hover:text-blue-700 text-xs flex items-center"
//                       >
//                         <FiPlus className="mr-1" /> Add Skill
//                       </button>
//                     </div>
//                     <div className="space-y-1">
//                       {updatedSkills.map((skill, idx) => (
//                         <div key={idx} className="flex items-center">
//                           <input
//                             value={skill}
//                             onChange={(e) => handleSkillChange(idx, e.target.value)}
//                             className="flex-1 p-1.5 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
//                             placeholder="Enter skill"
//                           />
//                           <button
//                             onClick={() => removeSkill(idx)}
//                             className="ml-1 text-red-500 hover:text-red-700 p-1"
//                           >
//                             <FiX size={16} />
//                           </button>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Documents</label>
//                     <div className="space-y-1 mb-2">
//                       {updatedDocuments.map((doc, idx) => (
//                         <div key={idx} className="flex justify-between items-center bg-gray-50 p-1.5 rounded text-xs">
//                           <span className="truncate max-w-[180px]">
//                             {doc.filename || doc.name}
//                           </span>
//                           <button
//                             onClick={() => removeDocument(idx)}
//                             className="text-red-500 hover:text-red-700 p-1"
//                           >
//                             <FiX size={14} />
//                           </button>
//                         </div>
//                       ))}
//                     </div>
//                     <label className="flex flex-col items-center px-3 py-1.5 bg-white text-blue-500 rounded-lg border border-blue-500 cursor-pointer hover:bg-blue-50 text-sm">
//                       <FiUpload className="mr-1" />
//                       <span>Upload Documents</span>
//                       <input 
//                         type="file" 
//                         multiple 
//                         accept=".pdf,.doc,.docx" 
//                         onChange={handleDocumentChange} 
//                         className="hidden" 
//                       />
//                     </label>
//                   </div>
                  
//                   <div className="flex justify-end space-x-2 pt-1">
//                     <button
//                       onClick={() => setEditingReviewId(null)}
//                       className="px-3 py-1 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       onClick={() => handleUpdateReview(review._id)}
//                       disabled={isUpdating}
//                       className={`px-3 py-1 text-white rounded-lg text-sm ${isUpdating ? 'bg-blue-400' : 'bg-blue-500 hover:bg-blue-600'}`}
//                     >
//                       {isUpdating ? 'Saving...' : 'Save'}
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="space-y-3">
//                   <button
//                     onClick={() => toggleAccordion(review._id)}
//                     className="w-full flex justify-between items-center text-left"
//                   >
//                     <h3 className="font-medium text-gray-800 truncate">
//                       {review.experience.substring(0, 40)}{review.experience.length > 40 ? "..." : ""}
//                     </h3>
//                     {mobileAccordionOpen === review._id ? (
//                       <FiChevronUp className="text-gray-500 ml-2" />
//                     ) : (
//                       <FiChevronDown className="text-gray-500 ml-2" />
//                     )}
//                   </button>

//                   {(mobileAccordionOpen === review._id || window.innerWidth >= 768) && (
//                     <>
//                       <div className="mt-1">
//                         <p className="text-gray-700 bg-gray-50 p-2 rounded-lg text-sm">
//                           {review.experience}
//                         </p>
//                       </div>
                      
//                       <div className="mt-1">
//                         <h4 className="text-xs font-medium text-gray-700 mb-1">Skills</h4>
//                         <div className="flex flex-wrap gap-1">
//                           {review.skills.map((skill, idx) => (
//                             <span
//                               key={idx}
//                               className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs"
//                             >
//                               {skill}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
                      
//                       {review.documents?.length > 0 && (
//                         <div className="mt-2">
//                           <h4 className="text-xs font-medium text-gray-700 mb-1">Documents</h4>
//                           <div className="space-y-1">
//                             {review.documents.map((doc) => (
//                               <div key={doc._id} className="flex items-center">
//                                 <a
//                                   href={doc.url}
//                                   target="_blank"
//                                   rel="noopener noreferrer"
//                                   className="text-blue-500 hover:underline flex items-center text-xs"
//                                 >
//                                   <FiFileText className="mr-1" size={12} />
//                                   {doc.filename}
//                                 </a>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}
                      
//                       <div className="flex justify-end space-x-2 pt-1">
//                         <button
//                           onClick={() => handleEditReview(review)}
//                           className="flex items-center px-2 py-1 text-blue-500 hover:text-blue-700 text-sm"
//                         >
//                           <FiEdit className="mr-1" size={14} /> Edit
//                         </button>
//                         <button
//                           onClick={() => handleDeleteReview(review._id)}
//                           className="flex items-center px-2 py-1 text-red-500 hover:text-red-700 text-sm"
//                         >
//                           <FiTrash2 className="mr-1" size={14} /> Delete
//                         </button>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
//           <div className="mx-auto w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-3">
//             <FiFileText className="text-gray-400 text-xl" />
//           </div>
//           <h3 className="text-base font-medium text-gray-700 mb-1">No reviews yet</h3>
//           <p className="text-gray-500 text-sm mb-3">Get started by creating your first review</p>
//           <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg inline-flex items-center text-sm">
//             <FiPlus className="mr-1" />
//             Create Review
//           </button>
//         </div>
//       )}
//     </section>
//   );

//   const renderSettingsTab = () => (
//     <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 max-w-2xl">
//       <h2 className="text-xl font-semibold text-gray-800 mb-6">Account Settings</h2>
      
//       <div className="space-y-6">
//         {/* Profile Image Update */}
//         <div>
//           <h3 className="text-lg font-medium text-gray-700 mb-4">Profile Picture</h3>
//           <div className="flex flex-col sm:flex-row items-center gap-6">
//             <div className="relative">
//               <img
//                 src={previewImage || "/default-profile.png"}
//                 alt="Profile"
//                 className="h-24 w-24 rounded-full border-4 border-white shadow-md"
//               />
//               <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full hover:bg-blue-600 cursor-pointer">
//                 <FiUpload size={14} />
//                 <input 
//                   type="file" 
//                   accept="image/*" 
//                   onChange={handleProfileImageChange}
//                   className="hidden"
//                 />
//               </label>
//             </div>
//             <button
//               onClick={updateProfileImage}
//               disabled={!profileImage || isUpdating}
//               className={`flex items-center px-4 py-2 rounded-lg ${!profileImage ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : isUpdating ? 'bg-blue-400 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
//             >
//               {isUpdating ? (
//                 <>
//                   <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   Saving...
//                 </>
//               ) : (
//                 <>
//                   <FiSave className="mr-2" />
//                   Save Image
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
        
//         {/* Password Change */}
//         <div>
//           <h3 className="text-lg font-medium text-gray-700 mb-4">Change Password</h3>
//           <form onSubmit={handlePasswordChange} className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
//               <input
//                 type="password"
//                 value={currentPassword}
//                 onChange={(e) => setCurrentPassword(e.target.value)}
//                 className="w-full p-2 border border-gray-300 rounded-lg"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
//               <input
//                 type="password"
//                 value={newPassword}
//                 onChange={(e) => setNewPassword(e.target.value)}
//                 className="w-full p-2 border border-gray-300 rounded-lg"
//                 required
//                 minLength={6}
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
//               <input
//                 type="password"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 className="w-full p-2 border border-gray-300 rounded-lg"
//                 required
//                 minLength={6}
//               />
//             </div>
//             <button
//               type="submit"
//               disabled={isUpdating}
//               className={`w-full flex justify-center items-center px-4 py-2 rounded-lg ${isUpdating ? 'bg-blue-400' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
//             >
//               {isUpdating ? (
//                 <>
//                   <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   Updating...
//                 </>
//               ) : 'Update Password'}
//             </button>
//           </form>
//         </div>
        
//         {/* Danger Zone */}
//         <div className="border-t border-gray-200 pt-6">
//           <h3 className="text-lg font-medium text-red-700 mb-4">Danger Zone</h3>
//           <div className="bg-red-50 p-4 rounded-lg">
//             <h4 className="font-medium text-red-700 mb-2">Delete Account</h4>
//             <p className="text-red-600 text-sm mb-4">
//               Once you delete your account, there is no going back. Please be certain.
//             </p>
//             <button
//               onClick={() => setShowDeleteModal(true)}
//               className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
//             >
//               Delete Account
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   if (loading) return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//     </div>
//   );

//   if (error && !user) return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center mx-4">
//         <h2 className="text-2xl font-bold text-red-500 mb-4">Error</h2>
//         <p className="text-gray-700 mb-6">{error}</p>
//         <button 
//           onClick={() => window.location.href = "/login"}
//           className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
//         >
//           Return to Login
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
//       {/* Mobile Header */}
//      <header className="md:hidden bg-white shadow-sm p-4 mt-10 flex justify-between items-center">
//         <h1 className="text-xl font-semibold text-gray-800 ">My Profile</h1>
//         <button 
//           onClick={toggleMobileMenu}
//           className="text-gray-500 hover:text-gray-700"
//         >
//           <FiMenu size={24} />
//         </button>
//       </header>

//       {/* Sidebar - Mobile */}
//       {mobileMenuOpen && (
//         <div className="md:hidden bg-white shadow-lg z-10">
//           <div className="p-4 border-b border-gray-200 flex items-center">
//             <img
//               src={previewImage || "/default-profile.png"}
//               alt="Profile"
//               className="h-10 w-10 rounded-full border-2 border-white shadow"
//             />
//             <div className="ml-3">
//               <h2 className="text-sm font-semibold text-gray-800">{user?.username}</h2>
//               <p className="text-xs text-gray-500">{user?.email}</p>
//             </div>
//           </div>
//           <nav className="p-2">
//             <ul className="space-y-1">
//               <li>
//                 <button
//                   onClick={() => {
//                     setActiveTab("overview");
//                     setMobileMenuOpen(false);
//                   }}
//                   className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${activeTab === "overview" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
//                 >
//                   <span className="flex items-center">
//                     <FiUser className="mr-3" />
//                     Overview
//                   </span>
//                 </button>
//               </li>
//               <li>
//                 <button
//                   onClick={() => {
//                     setActiveTab("reviews");
//                     setMobileMenuOpen(false);
//                   }}
//                   className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${activeTab === "reviews" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
//                 >
//                   <span className="flex items-center">
//                     <FiFileText className="mr-3" />
//                     My Reviews
//                   </span>
//                 </button>
//               </li>
//               <li>
//                 <button
//                   onClick={() => {
//                     setActiveTab("settings");
//                     setMobileMenuOpen(false);
//                   }}
//                   className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${activeTab === "settings" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
//                 >
//                   <span className="flex items-center">
//                     <FiSettings className="mr-3" />
//                     Settings
//                   </span>
//                 </button>
//               </li>
//             </ul>
//           </nav>
//           <div className="p-4 border-t border-gray-200">
//             <button
//               onClick={handleLogout}
//               className="w-full flex items-center justify-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
//             >
//               <FiLogOut className="mr-2" />
//               Logout
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Sidebar - Desktop */}
//       <aside className="hidden md:flex md:w-64 bg-white shadow-sm border-r border-gray-200 flex-col">
//         <div className="p-6">
//           <div className="flex items-center justify-center mb-6">
//             <div className="relative">
//               <img
//                 src={previewImage || "/default-profile.png"}
//                 alt="Profile"
//                 className="h-20 w-20 rounded-full border-4 border-white shadow-md"
//               />
//               <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full hover:bg-blue-600 cursor-pointer">
//                 <FiUpload size={14} />
//                 <input 
//                   type="file" 
//                   accept="image/*" 
//                   onChange={handleProfileImageChange}
//                   className="hidden"
//                 />
//               </label>
//             </div>
//           </div>
          
//           <h2 className="text-xl font-semibold text-gray-800 text-center">{user?.username}</h2>
//           <p className="text-sm text-gray-500 text-center">{user?.email}</p>
//         </div>

//         <nav className="flex-1 px-4">
//           <ul className="space-y-1">
//             <li>
//               <button
//                 onClick={() => setActiveTab("overview")}
//                 className={`w-full flex items-center px-4 py-3 rounded-lg ${activeTab === "overview" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
//               >
//                 <FiUser className="mr-3" />
//                 Overview
//               </button>
//             </li>
//             <li>
//               <button
//                 onClick={() => setActiveTab("reviews")}
//                 className={`w-full flex items-center px-4 py-3 rounded-lg ${activeTab === "reviews" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
//               >
//                 <FiFileText className="mr-3" />
//                 My Reviews
//               </button>
//             </li>
//             <li>
//               <button
//                 onClick={() => setActiveTab("settings")}
//                 className={`w-full flex items-center px-4 py-3 rounded-lg ${activeTab === "settings" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
//               >
//                 <FiSettings className="mr-3" />
//                 Settings
//               </button>
//             </li>
//           </ul>
//         </nav>

//         <div className="p-4 border-t border-gray-200">
//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center justify-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
//           >
//             <FiLogOut className="mr-2" />
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-4 md:p-8 overflow-y-auto">
//         <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
//           <h1 className="text-2xl font-bold text-gray-800 mb-2 md:mb-0">
//             {activeTab === "overview" && "Dashboard Overview"}
//             {activeTab === "reviews" && "My Reviews"}
//             {activeTab === "settings" && "Account Settings"}
//           </h1>
//           <div className="text-sm text-gray-500">
//             Last login: {new Date().toLocaleDateString()}
//           </div>
//         </div>

//         {error && (
//           <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r">
//             <div className="flex items-start">
//               <div className="flex-shrink-0 pt-0.5">
//                 <FiAlertCircle className="h-5 w-5 text-red-500" />
//               </div>
//               <div className="ml-3">
//                 <p className="text-sm text-red-700">{error}</p>
//               </div>
//             </div>
//           </div>
//         )}

//         {success && (
//           <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r">
//             <div className="flex items-start">
//               <div className="flex-shrink-0 pt-0.5">
//                 <FiCheck className="h-5 w-5 text-green-500" />
//               </div>
//               <div className="ml-3">
//                 <p className="text-sm text-green-700">{success}</p>
//               </div>
//             </div>
//           </div>
//         )}

//         {activeTab === "overview" && renderOverviewTab()}
//         {activeTab === "reviews" && renderReviewsTab()}
//         {activeTab === "settings" && renderSettingsTab()}

//         {/* Delete Account Modal */}
//         {showDeleteModal && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-2">
//               <div className="p-4">
//                 <div className="flex items-center justify-center w-10 h-10 mx-auto bg-red-100 rounded-full mb-3">
//                   <FiTrash2 className="text-red-600 text-lg" />
//                 </div>
//                 <h3 className="text-lg font-medium text-gray-900 text-center mb-1">
//                   Delete Account
//                 </h3>
//                 <p className="text-gray-500 text-sm text-center mb-4">
//                   Are you sure you want to permanently delete your account and all associated data?
//                   This action cannot be undone.
//                 </p>
//                 <div className="flex justify-center space-x-3">
//                   <button
//                     onClick={() => setShowDeleteModal(false)}
//                     className="px-3 py-1.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={handleDeleteProfile}
//                     className="px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
//                   >
//                     Delete Account
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default Profile;










import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { 
  FiEdit, 
  FiTrash2, 
  FiUpload, 
  FiX, 
  FiPlus, 
  FiUser, 
  FiFileText, 
  FiSettings, 
  FiLogOut,
  FiMenu,
  FiChevronDown,
  FiChevronUp,
  FiSave,
  FiCheck,
  FiAlertCircle
} from "react-icons/fi";
import API from "../Api/axioninstance";

const Profile = () => {
  // State declarations
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userReviews, setUserReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [updatedExperience, setUpdatedExperience] = useState("");
  const [updatedSkills, setUpdatedSkills] = useState([]);
  const [updatedDocuments, setUpdatedDocuments] = useState([]);
  const [activeTab, setActiveTab] = useState("reviews");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordionOpen, setMobileAccordionOpen] = useState(null);
  
  // Settings state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  // Fetch user data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          window.location.href = "/login";
          return;
        }

        // Include auth header
        const headers = { Authorization: `Bearer ${token}` };

        const { data: currentUser } = await API.get(`/auth/profile`, { headers });
        setUser(currentUser);
        if (!currentUser?._id) throw new Error("Invalid user data received");

        const { data: reviewsResponse } = await API.get(
          `/review/user/${currentUser._id}`,
          { headers }
        );

        setUserReviews(reviewsResponse.reviews || []);
        setPreviewImage(currentUser.profileImage || "");
      } catch (err) {
        console.error("Error fetching profile data:", err);
        setError(err.response?.data?.message || "Failed to load profile. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Handlers
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const handleDeleteProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const userId = user?._id;
      if (!userId) throw new Error("User ID not found");

      await API.delete(`/auth/delete/${userId}`, { headers });
      handleLogout();
    } catch (err) {
      console.error("Delete profile error:", err);
      setError(
        err.response?.data?.message || "Failed to delete profile. Please check with the administrator."
      );
    } finally {
      setShowDeleteModal(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      await API.delete(`/review/delete/${reviewId}`, { headers });
      setUserReviews(userReviews.filter((review) => review._id !== reviewId));
      setSuccess("Review deleted successfully");
    } catch (err) {
      console.error("Error deleting review:", err);
      setError(err.response?.data?.message || "Failed to delete review. Please try again.");
    }
  };

  const handleEditReview = (review) => {
    setEditingReviewId(review._id);
    setUpdatedExperience(review.experience || "");
    setUpdatedSkills([... (review.skills || [])]);
    setUpdatedDocuments([...(review.documents || [])]);
  };

  const handleSkillChange = (index, value) => {
    const newSkills = [...updatedSkills];
    newSkills[index] = value;
    setUpdatedSkills(newSkills);
  };

  const addSkill = () => setUpdatedSkills([...updatedSkills, ""]);
  const removeSkill = (index) => setUpdatedSkills(updatedSkills.filter((_, i) => i !== index));
  
  const handleDocumentChange = (e) => {
    const files = Array.from(e.target.files);
    setUpdatedDocuments((prevDocs) => [...prevDocs, ...files]);
  };
  
  const removeDocument = (index) =>
    setUpdatedDocuments((prevDocs) => prevDocs.filter((_, i) => i !== index));

  const handleUpdateReview = async (reviewId) => {
    if (!updatedExperience.trim() || updatedSkills.length === 0) {
      setError("Experience and at least one skill are required.");
      return;
    }

    try {
      setIsUpdating(true);
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const formData = new FormData();
      formData.append("experience", updatedExperience);
      formData.append("skills", JSON.stringify(updatedSkills));
      
      updatedDocuments.forEach((doc, index) => {
        if (doc instanceof File) {
          formData.append("documents", doc);
        } else {
          // existing doc objects
          formData.append(`existingDocs[${index}]`, JSON.stringify(doc));
        }
      });

      const { data } = await API.put(
        `/review/update/${reviewId}`,
        formData,
        { headers }
      );

      setUserReviews(userReviews.map((review) => 
        review._id === reviewId ? data.review : review
      ));
      setEditingReviewId(null);
      setSuccess("Review updated successfully");
      setError(null);
    } catch (err) {
      console.error("Error updating review:", err);
      setError(err.response?.data?.message || "Failed to update review.");
    } finally {
      setIsUpdating(false);
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleAccordion = (id) => {
    setMobileAccordionOpen(mobileAccordionOpen === id ? null : id);
  };

  // Settings handlers
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("New passwords don't match");
      return;
    }

    try {
      setIsUpdating(true);
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      await API.put(
        `/auth/change-password`,
        { currentPassword, newPassword },
        { headers }
      );

      setSuccess("Password changed successfully");
      setError(null);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error("Password change error:", err);
      setError(err.response?.data?.message || "Failed to change password");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleProfileImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const updateProfileImage = async () => {
    if (!profileImage) return;

    try {
      setIsUpdating(true);
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const formData = new FormData();
      formData.append("profileImage", profileImage);

      const { data } = await API.put(
        `/auth/profile-image`,
        formData,
        { headers: { ...headers, "Content-Type": "multipart/form-data" } }
      );

      setUser(data.user);
      setSuccess("Profile image updated successfully");
      setError(null);
      setProfileImage(null);
    } catch (err) {
      console.error("Profile image update error:", err);
      setError(err.response?.data?.message || "Failed to update profile image");
    } finally {
      setIsUpdating(false);
    }
  };

  // Render functions
  const renderOverviewTab = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-base font-medium text-gray-700 mb-1">Total Reviews</h3>
        <p className="text-2xl font-bold text-blue-600">{userReviews.length}</p>
      </div>
      
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-base font-medium text-gray-700 mb-1">Skills</h3>
        <div className="flex flex-wrap gap-1 mt-1">
          {Array.from(new Set(userReviews.flatMap(review => review.skills || [])))
            .slice(0, 3)
            .map((skill, idx) => (
              <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs">
                {skill}
              </span>
            ))}
          {userReviews.flatMap(review => review.skills || []).length > 3 && (
            <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
              +{new Set(userReviews.flatMap(review => review.skills || [])).size - 3} more
            </span>
          )}
        </div>
      </div>
      
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-base font-medium text-gray-700 mb-1">Recent Activity</h3>
        {userReviews.length > 0 ? (
          <p className="text-gray-600 text-sm">
            Last review: {new Date(userReviews[0].updatedAt).toLocaleDateString()}
          </p>
        ) : (
          <p className="text-gray-600 text-sm">No recent activity</p>
        )}
      </div>
    </div>
  );

  const renderReviewsTab = () => (
    <section>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-2">
        <h2 className="text-xl font-semibold text-gray-800">Your Reviews</h2>

        <button 
          onClick={() => navigate("/review")} 
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg flex items-center justify-center text-sm sm:text-base"
        >
          <FiPlus className="mr-1" />
          Add New Review
        </button>
      </div>

      {userReviews.length > 0 ? (
        <div className="space-y-3">
          {userReviews.map((review) => (
            <div key={review._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              {editingReviewId === review._id ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                    <textarea
                      value={updatedExperience}
                      onChange={(e) => setUpdatedExperience(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-sm font-medium text-gray-700">Skills</label>
                      <button
                        onClick={addSkill}
                        className="text-blue-500 hover:text-blue-700 text-xs flex items-center"
                      >
                        <FiPlus className="mr-1" /> Add Skill
                      </button>
                    </div>
                    <div className="space-y-1">
                      {updatedSkills.map((skill, idx) => (
                        <div key={idx} className="flex items-center">
                          <input
                            value={skill}
                            onChange={(e) => handleSkillChange(idx, e.target.value)}
                            className="flex-1 p-1.5 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                            placeholder="Enter skill"
                          />
                          <button
                            onClick={() => removeSkill(idx)}
                            className="ml-1 text-red-500 hover:text-red-700 p-1"
                          >
                            <FiX size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Documents</label>
                    <div className="space-y-1 mb-2">
                      {updatedDocuments.map((doc, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-gray-50 p-1.5 rounded text-xs">
                          <span className="truncate max-w-[180px]">
                            {doc.filename || doc.name}
                          </span>
                          <button
                            onClick={() => removeDocument(idx)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <FiX size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <label className="flex flex-col items-center px-3 py-1.5 bg-white text-blue-500 rounded-lg border border-blue-500 cursor-pointer hover:bg-blue-50 text-sm">
                      <FiUpload className="mr-1" />
                      <span>Upload Documents</span>
                      <input 
                        type="file" 
                        multiple 
                        accept=".pdf,.doc,.docx" 
                        onChange={handleDocumentChange} 
                        className="hidden" 
                      />
                    </label>
                  </div>
                  
                  <div className="flex justify-end space-x-2 pt-1">
                    <button
                      onClick={() => setEditingReviewId(null)}
                      className="px-3 py-1 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleUpdateReview(review._id)}
                      disabled={isUpdating}
                      className={`px-3 py-1 text-white rounded-lg text-sm ${isUpdating ? 'bg-blue-400' : 'bg-blue-500 hover:bg-blue-600'}`}
                    >
                      {isUpdating ? 'Saving...' : 'Save'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <button
                    onClick={() => toggleAccordion(review._id)}
                    className="w-full flex justify-between items-center text-left"
                  >
                    <h3 className="font-medium text-gray-800 truncate">
                      {(review.experience || "").substring(0, 40)}{(review.experience || "").length > 40 ? "..." : ""}
                    </h3>
                    {mobileAccordionOpen === review._id ? (
                      <FiChevronUp className="text-gray-500 ml-2" />
                    ) : (
                      <FiChevronDown className="text-gray-500 ml-2" />
                    )}
                  </button>

                  {(mobileAccordionOpen === review._id || window.innerWidth >= 768) && (
                    <>
                      <div className="mt-1">
                        <p className="text-gray-700 bg-gray-50 p-2 rounded-lg text-sm">
                          {review.experience}
                        </p>
                      </div>

                      {/* Display companyName (read-only) */}
                      <div className="mt-2">
                        <h4 className="text-xs font-medium text-gray-700">Company</h4>
                        <p className="text-sm text-gray-800 font-semibold">
                          {review.companyName || "Not provided"}
                        </p>
                      </div>

                      {/* Display status (read-only) */}
                      <div className="mt-1">
                        <h4 className="text-xs font-medium text-gray-700">Status</h4>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            review.status === "Selected"
                              ? "bg-green-100 text-green-700"
                              : review.status === "Rejected"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {review.status || "Pending"}
                        </span>
                      </div>

                      <div className="mt-1">
                        <h4 className="text-xs font-medium text-gray-700 mb-1">Skills</h4>
                        <div className="flex flex-wrap gap-1">
                          {(review.skills || []).map((skill, idx) => (
                            <span
                              key={idx}
                              className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {review.documents?.length > 0 && (
                        <div className="mt-2">
                          <h4 className="text-xs font-medium text-gray-700 mb-1">Documents</h4>
                          <div className="space-y-1">
                            {review.documents.map((doc) => (
                              <div key={doc._id || doc.name} className="flex items-center">
                                <a
                                  href={doc.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-500 hover:underline flex items-center text-xs"
                                >
                                  <FiFileText className="mr-1" size={12} />
                                  {doc.filename || doc.name}
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex justify-end space-x-2 pt-1">
                        <button
                          onClick={() => handleEditReview(review)}
                          className="flex items-center px-2 py-1 text-blue-500 hover:text-blue-700 text-sm"
                        >
                          <FiEdit className="mr-1" size={14} /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteReview(review._id)}
                          className="flex items-center px-2 py-1 text-red-500 hover:text-red-700 text-sm"
                        >
                          <FiTrash2 className="mr-1" size={14} /> Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
          <div className="mx-auto w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-3">
            <FiFileText className="text-gray-400 text-xl" />
          </div>
          <h3 className="text-base font-medium text-gray-700 mb-1">No reviews yet</h3>
          <p className="text-gray-500 text-sm mb-3">Get started by creating your first review</p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg inline-flex items-center text-sm" onClick={() => navigate("/review")}>
            <FiPlus className="mr-1" />
            Create Review
          </button>









        </div>
      )}
    </section>
  );





  const renderSettingsTab = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 max-w-2xl">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Account Settings</h2>
      
      <div className="space-y-6">
        {/* Profile Image Update */}
        <div>
          <h3 className="text-lg font-medium text-gray-700 mb-4">Profile Picture</h3>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <img
                src={previewImage || "/default-profile.png"}
                alt="Profile"
                className="h-24 w-24 rounded-full border-4 border-white shadow-md"
              />
              <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full hover:bg-blue-600 cursor-pointer">
                <FiUpload size={14} />
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleProfileImageChange}
                  className="hidden"
                />
              </label>
            </div>
            <button
              onClick={updateProfileImage}
              disabled={!profileImage || isUpdating}
              className={`flex items-center px-4 py-2 rounded-lg ${!profileImage ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : isUpdating ? 'bg-blue-400 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
            >
              {isUpdating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                <>
                  <FiSave className="mr-2" />
                  Save Image
                </>
              )}
            </button>
          </div>
        </div>
        
        {/* Password Change */}
        <div>
          <h3 className="text-lg font-medium text-gray-700 mb-4">Change Password</h3>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
                required
                minLength={6}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
                required
                minLength={6}
              />
            </div>
            <button
              type="submit"
              disabled={isUpdating}
              className={`w-full flex justify-center items-center px-4 py-2 rounded-lg ${isUpdating ? 'bg-blue-400' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
            >
              {isUpdating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Updating...
                </>
              ) : 'Update Password'}
            </button>
          </form>
        </div>
        
        {/* Danger Zone */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium text-red-700 mb-4">Danger Zone</h3>
          <div className="bg-red-50 p-4 rounded-lg">
            <h4 className="font-medium text-red-700 mb-2">Delete Account</h4>
            <p className="text-red-600 text-sm mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  if (error && !user) return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center mx-4">
        <h2 className="text-2xl font-bold text-red-500 mb-4">Error</h2>
        <p className="text-gray-700 mb-6">{error}</p>
        <button 
          onClick={() => window.location.href = "/login"}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
        >
          Return to Login
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
     <header className="md:hidden bg-white shadow-sm p-4 mt-10 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-800 ">My Profile</h1>
        <button 
          onClick={toggleMobileMenu}
          className="text-gray-500 hover:text-gray-700"
        >
          <FiMenu size={24} />
        </button>
      </header>

      {/* Sidebar - Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg z-10">
          <div className="p-4 border-b border-gray-200 flex items-center">
            <img
              src={previewImage || "/default-profile.png"}
              alt="Profile"
              className="h-10 w-10 rounded-full border-2 border-white shadow"
            />
            <div className="ml-3">
              <h2 className="text-sm font-semibold text-gray-800">{user?.username}</h2>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </div>
          <nav className="p-2">
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => {
                    setActiveTab("overview");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${activeTab === "overview" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <span className="flex items-center">
                    <FiUser className="mr-3" />
                    Overview
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab("reviews");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${activeTab === "reviews" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <span className="flex items-center">
                    <FiFileText className="mr-3" />
                    My Reviews
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab("settings");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg ${activeTab === "settings" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
                >
                  <span className="flex items-center">
                    <FiSettings className="mr-3" />
                    Settings
                  </span>
                </button>
              </li>
            </ul>
          </nav>
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              <FiLogOut className="mr-2" />
              Logout
            </button>
          </div>
        </div>
      )}

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex md:w-64 bg-white shadow-sm border-r border-gray-200 flex-col">
        <div className="p-6">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <img
                src={previewImage || "/default-profile.png"}
                alt="Profile"
                className="h-20 w-20 rounded-full border-4 border-white shadow-md"
              />
              <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full hover:bg-blue-600 cursor-pointer">
                <FiUpload size={14} />
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleProfileImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>
          
          <h2 className="text-xl font-semibold text-gray-800 text-center">{user?.username}</h2>
          <p className="text-sm text-gray-500 text-center">{user?.email}</p>
        </div>

        <nav className="flex-1 px-4">
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => setActiveTab("overview")}
                className={`w-full flex items-center px-4 py-3 rounded-lg ${activeTab === "overview" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
              >
                <FiUser className="mr-3" />
                Overview
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`w-full flex items-center px-4 py-3 rounded-lg ${activeTab === "reviews" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
              >
                <FiFileText className="mr-3" />
                My Reviews
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab("settings")}
                className={`w-full flex items-center px-4 py-3 rounded-lg ${activeTab === "settings" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`}
              >
                <FiSettings className="mr-3" />
                Settings
              </button>
            </li>
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <FiLogOut className="mr-2" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2 md:mb-0">
            {activeTab === "overview" && "Dashboard Overview"}
            {activeTab === "reviews" && "My Reviews"}
            {activeTab === "settings" && "Account Settings"}
          </h1>
          <div className="text-sm text-gray-500">
            Last login: {new Date().toLocaleDateString()}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <FiAlertCircle className="h-5 w-5 text-red-500" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <FiCheck className="h-5 w-5 text-green-500" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">{success}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "overview" && renderOverviewTab()}
        {activeTab === "reviews" && renderReviewsTab()}
        {activeTab === "settings" && renderSettingsTab()}

        {/* Delete Account Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-2">
              <div className="p-4">
                <div className="flex items-center justify-center w-10 h-10 mx-auto bg-red-100 rounded-full mb-3">
                  <FiTrash2 className="text-red-600 text-lg" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 text-center mb-1">
                  Delete Account
                </h3>
                <p className="text-gray-500 text-sm text-center mb-4">
                  Are you sure you want to permanently delete your account and all associated data?
                  This action cannot be undone.
                </p>
                <div className="flex justify-center space-x-3">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteProfile}
                    className="px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
                  >
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Profile;



