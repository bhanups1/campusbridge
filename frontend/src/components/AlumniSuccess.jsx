
// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import axios from 'axios';
// import API from '../Api/axioninstance';

// const AlumniSuccess = () => {
//   const [alumni, setAlumni] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//    const baseUrl = import.meta.env.VITE_API_BASE_URL;

//   useEffect(() => {
//     const fetchAlumniData = async () => {
//       try {
//         const response = await API.get(`/auth/users`);
//         const alumniData = response.data.map((user, index) => ({
//           id: user._id || index,
//           name: user.username || 'Anonymous',
//           company: user.companyName || 'Not specified',
//           position: user.position || 'Alumni',
//           batch: user.batch || '2023',
//           image: user.profileImage || `https://i.pravatar.cc/150?img=${index % 70}`,
//           testimonial: user.testimonial || 'Great experience with the placement cell!',
//          linkedInId: user.linkedInId || '#'
//         }));
//         setAlumni(alumniData);
//       } catch (err) {
//         setError(err.message);
//         console.error('Error fetching alumni:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAlumniData();
//   }, []);

//   // Animation variants
//   const container = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1
//       }
//     }
//   };

//   const item = {
//     hidden: { opacity: 0, y: 20 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-[50vh]">
//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//           className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
//         />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <motion.div 
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="text-center py-16"
//       >
//         <div className="bg-red-50 border-l-4 border-red-500 p-4 max-w-md mx-auto">
//           <div className="flex items-center">
//             <div className="flex-shrink-0">
//               <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//               </svg>
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-red-700">
//                 Failed to load alumni data: {error}
//               </p>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     );
//   }

//   return (
//     <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
//       <div className="max-w-7xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
//             <span className="block">Alumni Success Stories</span>
//             <span className="block text-blue-600 mt-2">Where Our Graduates Are Now</span>
//           </h2>
//           <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
//             Discover how our alumni are making an impact in top companies worldwide
//           </p>
//         </motion.div>

//         <motion.div
//           variants={container}
//           initial="hidden"
//           animate="show"
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//         >
//           {alumni.map((alum) => (
//             <motion.div
//               key={alum.id}
//               variants={item}
//               whileHover={{ y: -5 }}
//               className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
//             >
//               <div className="p-3">
//                 <div className="flex flex-col items-center">
//                   {/* Profile image with elegant border */}
//                   <div className="relative mb-6">
//                     <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-r from-blue-400 to-blue-600">
//                       <img
//                         src={alum.image}
//                         alt={alum.name}
//                         className="w-full h-full rounded-full object-cover border-4 border-white"
//                         onError={(e) => {
//                           e.target.src = `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`;
//                         }}
//                       />
//                     </div>
//                     {/* Company badge */}
//                     {alum.company && (
//                       <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md border border-gray-200">
//                         <span className="text-xs font-medium text-blue-600 whitespace-nowrap">
//                           {alum.company}
//                         </span>
//                       </div>
//                     )}
//                   </div>

//                   {/* Alumni info */}
//                   <div className="text-center">
//                     <h3 className="text-xl font-bold text-gray-900">{alum.name}</h3>
//                     <p className="text-blue-500 font-medium mt-1">{alum.position}</p>
//                     <p className="text-sm text-gray-500 mt-2">Batch of {alum.batch}</p>
                    
//                     {/* Testimonial with elegant quotes */}
//                     {alum.testimonial && (
//                       <div className="mt-4 relative">
//                         <svg
//                           className="absolute -top-3 -left-3 h-6 w-6 text-gray-200"
//                           fill="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
//                         </svg>
//                         <blockquote className="text-gray-600 italic">
//                           "{alum.testimonial}"
//                         </blockquote>
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 {/* LinkedIn button with smooth transition */}
//                 <div className="mt-6 flex justify-center">
//                   <a
//                     href={alum.linkedInId}
                    
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                   >
//                     <svg
//                       className="-ml-1 mr-2 h-5 w-5"
//                       fill="currentColor"
//                       viewBox="0 0 24 24"
//                       aria-hidden="true"
//                     >
//                       <path
//                         fillRule="evenodd"
//                         d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
//                         clipRule="evenodd"
//                       />
//                     </svg>
//                     Connect on LinkedIn
//                   </a>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default AlumniSuccess;










import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import API from '../Api/axioninstance';

const AlumniSuccess = () => {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchAlumniData = async () => {
      try {
        // Fetch all users
        const userRes = await API.get(`/auth/users`);
        const users = userRes.data;

        // Fetch all reviews to get company info
        const reviewRes = await API.get("/review/all");
        const reviews = reviewRes.data.reviews || [];

        // Merge users + companyName from reviews
        const alumniData = users.map((user, index) => {
          // find reviews written by this user
          const userReviews = reviews.filter(
            (r) => r.userId?._id === user._id
          );

          // Get the first company or fallback
          const companyName =
            userReviews.length > 0 ? userReviews[0].companyName : "Not specified";

          return {
            id: user._id || index,
            name: user.username || "Anonymous",
            company: companyName,
            position: user.position || "Alumni",
            batch: user.batch || "2023",
            image:
              user.profileImage ||
              `https://i.pravatar.cc/150?img=${index % 70}`,
            testimonial:
              user.testimonial ||
              "Great experience with the placement cell!",
            linkedInId: user.linkedInId || "#",
          };
        });

        setAlumni(alumniData);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching alumni:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAlumniData();
  }, []);

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (error) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <div className="bg-red-50 border-l-4 border-red-500 p-4 max-w-md mx-auto">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">
                Failed to load alumni data: {error}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            <span className="block">Alumni Success Stories</span>
            <span className="block text-blue-600 mt-2">Where Our Graduates Are Now</span>
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            Discover how our alumni are making an impact in top companies worldwide
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {alumni.map((alum) => (
            <motion.div
              key={alum.id}
              variants={item}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
            >
              <div className="p-3">
                <div className="flex flex-col items-center">

                  {/* Profile image with elegant border */}
                  <div className="relative mb-6">
                    <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-r from-blue-400 to-blue-600">
                      <img
                        src={alum.image}
                        alt={alum.name}
                        className="w-full h-full rounded-full object-cover border-4 border-white"
                        onError={(e) => {
                          e.target.src = `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`;
                        }}
                      />
                    </div>

                    {/* Company Badge */}
                    {alum.company && (
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md border border-gray-200">
                        <span className="text-xs font-medium text-blue-600 whitespace-nowrap">
                          {alum.company}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Alumni info */}
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900">{alum.name}</h3>
                    <p className="text-blue-500 font-medium mt-1">{alum.position}</p>
                    <p className="text-sm text-gray-500 mt-2">Batch of {alum.batch}</p>

                    {alum.testimonial && (
                      <div className="mt-4 relative">
                        <svg
                          className="absolute -top-3 -left-3 h-6 w-6 text-gray-200"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>
                        <blockquote className="text-gray-600 italic">
                          "{alum.testimonial}"
                        </blockquote>
                      </div>
                    )}
                  </div>
                </div>

                {/* LinkedIn Button */}
                <div className="mt-6 flex justify-center">
                  <a
                    href={alum.linkedInId}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300"
                  >
                    <svg
                      className="-ml-1 mr-2 h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AlumniSuccess;
