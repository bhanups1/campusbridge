










// import { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import axios from 'axios';

// export default function UserList() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const companyName = location.state?.companyName;
//   const statusFilter = location.state?.status;

//   const baseUrl = import.meta.env.VITE_API_BASE_URL;

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // 🟦 Fetch ALL REVIEWS (correct source)
//       const reviewRes = await axios.get("http://localhost:5000/api/review/all");


//         const reviews = reviewRes.data.reviews || [];

//         // 🟦 Filter reviews (company + status)
//         const filteredReviews = reviews.filter((review) => {
//           const matchesCompany =
//             review.companyName?.toLowerCase() === companyName?.toLowerCase();

//           const matchesStatus =
//             statusFilter === "Selected"
//               ? review.status === "Selected"
//               : review.status !== "Selected";

//           return matchesCompany && matchesStatus;
//         });

//         // 🟦 Extract unique users from reviews
//         const uniqueUsers = [];

//         filteredReviews.forEach((r) => {
//           if (!uniqueUsers.some((u) => u.id === r.userId?._id)) {
//             uniqueUsers.push({
//               id: r.userId?._id,
//               username: r.userId?.username,
//               email: r.userId?.email,
//               batch: r.userId?.batch,
//               profilePicture: r.userId?.profileImage || "/default-avatar.png",
//               companyName: r.companyName,
//               status: r.status,
//             });
//           }
//         });

//         setUsers(uniqueUsers);
//       } catch (err) {
//         console.error("Error loading users:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [companyName, statusFilter]);

//   return (
//     <div className="min-h-screen p-6 bg-gradient-to-br from-gray-50 to-blue-50">
//       <button
//         onClick={() => navigate(-1)}
//         className="mb-4 bg-gray-700 text-white px-4 py-2 rounded-lg"
//       >
//         ← Back
//       </button>

//       <h1 className="text-3xl font-bold text-center mb-6">
//         {statusFilter} Students — {companyName}
//       </h1>

//       {loading ? (
//         <p className="text-center">Loading...</p>
//       ) : users.length === 0 ? (
//         <p className="text-center text-gray-500">No students found.</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {users.map((u) => (
//             <div
//               key={u.id}
//               onClick={() => navigate(`/user-details/${u.id}`)}
//               className="bg-white shadow-lg p-6 rounded-lg cursor-pointer hover:shadow-xl transition"
//             >
//               <img
//                 src={u.profilePicture}
//                 alt={u.username}
//                 className="h-24 w-24 rounded-full mx-auto mb-4"
//               />
//               <h2 className="text-xl font-semibold text-center">{u.username}</h2>
//               <p className="text-center text-gray-600">{u.email}</p>

//               <div className="text-center mt-3">
//                 <span
//                   className={`px-3 py-1 rounded-full text-sm ${
//                     u.status === "Selected"
//                       ? "bg-green-100 text-green-700"
//                       : "bg-red-100 text-red-700"
//                   }`}
//                 >
//                   {u.status}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }








import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import API from './Api/axioninstance';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const companyName = location.state?.companyName;
  const statusFilter = location.state?.status;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch ALL reviews
        const reviewRes = await API.get("/review/all");
        const reviews = reviewRes.data.reviews || [];

        // Filter reviews (company + status)
        const filteredReviews = reviews.filter((review) => {
          const matchesCompany =
            review.companyName?.toLowerCase() === companyName?.toLowerCase();

          const matchesStatus =
            statusFilter === "Selected"
              ? review.status === "Selected"
              : review.status !== "Selected";

          return matchesCompany && matchesStatus;
        });

        // Extract unique users
        const uniqueUsers = [];
        filteredReviews.forEach((r) => {
          if (!uniqueUsers.some((u) => u.id === r.userId?._id)) {
            uniqueUsers.push({
              id: r.userId?._id,
              username: r.userId?.username,
              email: r.userId?.email,
              batch: r.userId?.batch,
              profilePicture: r.userId?.profileImage || "/default-avatar.png",
              companyName: r.companyName,
              status: r.status,
            });
          }
        });

        setUsers(uniqueUsers);
      } catch (err) {
        console.error("Error loading users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [companyName, statusFilter]);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-50 to-blue-50">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-gray-700 text-white px-4 py-2 rounded-lg"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold text-center mb-6">
        {statusFilter} Students — {companyName}
      </h1>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : users.length === 0 ? (
        <p className="text-center text-gray-500">No students found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((u) => (
            <div
              key={u.id}
              onClick={() => navigate(`/user-details/${u.id}`)}
              className="
                bg-white border border-gray-200 p-6 rounded-2xl cursor-pointer 
                shadow-md hover:shadow-2xl 
                transition-all duration-300 
                hover:-translate-y-2 hover:bg-blue-50/30
              "
            >
              <div className="flex flex-col items-center">
                <div className="relative">
                  <img
                    src={u.profilePicture}
                    alt={u.username}
                    className="h-24 w-24 rounded-full object-cover border-4 border-white shadow-md"
                  />

                  {/* Status Badge */}
                  <span
                    className={`absolute -bottom-2 right-0 px-3 py-1 text-xs rounded-full shadow-sm ${
                      u.status === "Selected"
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    {u.status}
                  </span>
                </div>

                <h2 className="text-xl font-semibold mt-4">{u.username}</h2>
                <p className="text-gray-600 text-sm">{u.email}</p>

                <div className="mt-3 text-sm bg-blue-100 text-blue-700 px-4 py-1 rounded-full">
                  {u.companyName}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
