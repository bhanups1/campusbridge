
// // import axios from "axios";

// // const API = axios.create({
// //   baseURL: "http://localhost:5000/api", // Update with deployed backend URL if needed
// //   timeout: 10000, // Set timeout to prevent hanging requests
// //   headers: {
// //     "Content-Type": "application/json",
// //   },
// // });

// // // Interceptor to attach token automatically
// // API.interceptors.request.use(
// //   (req) => {
// //     const token = localStorage.getItem("token");
// //     if (token) {
// //       req.headers.Authorization = `Bearer ${token}`;
// //     }
// //     return req;
// //   },
// //   (error) => {
// //     console.error("Request Interceptor Error:", error);
// //     return Promise.reject(error);
// //   }
// // );

// // // Interceptor to handle responses & errors
// // API.interceptors.response.use(
// //   (response) => response,
// //   (error) => {
// //     if (error.response) {
// //       // Handle known errors (e.g., Unauthorized, Not Found, etc.)
// //       console.error("API Error:", error.response.status, error.response.data);
// //       if (error.response.status === 401) {
// //         alert("Session expired. Please log in again.");
// //         localStorage.removeItem("token");
// //         window.location.href = "/login"; // Redirect to login page
// //       }
// //     } else if (error.request) {
// //       console.error("No response received:", error.request);
// //       alert("No response from the server. Please try again.");
// //     } else {
// //       console.error("Request Error:", error.message);
// //       alert("An error occurred. Please try again.");
// //     }
// //     return Promise.reject(error);
// //   }
// // );

// // export default API;



// import axios from "axios";
// import { message } from "antd";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api",
//   timeout: 10000,
//   headers: {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//   },
//   withCredentials: true, // For cookies if using session-based auth
// });

// // Request interceptor
// API.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("facultyToken") || localStorage.getItem("token");
    
//     // Attach token if available
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     // Add request timestamp for debugging
//     config.headers["X-Request-Timestamp"] = new Date().toISOString();

//     return config;
//   },
//   (error) => {
//     console.error("Request Interceptor Error:", error);
//     return Promise.reject(error);
//   }
// );

// // Response interceptor
// API.interceptors.response.use(
//   (response) => {
//     // Handle successful responses
//     if (response.data?.token) {
//       // Store new token if received in response
//       localStorage.setItem("facultyToken", response.data.token);
//     }
//     return response;
//   },
//   (error) => {
//     // Handle errors
//     const originalRequest = error.config;
//     const status = error.response?.status;
//     const errorMessage = error.response?.data?.message || "An error occurred";

//     // Log detailed error info in development
//     if (process.env.NODE_ENV === "development") {
//       console.group("API Error");
//       console.error("Status:", status);
//       console.error("Message:", errorMessage);
//       console.error("Request:", originalRequest);
//       console.groupEnd();
//     }

//     // Handle specific status codes
//     switch (status) {
//       case 401: // Unauthorized
//         if (!originalRequest._retry && error.response?.data?.refreshToken) {
//           // Try to refresh token if available
//           originalRequest._retry = true;
//           return refreshTokenAndRetry(originalRequest);
//         }
//         handleUnauthorized();
//         break;

//       case 403: // Forbidden
//         message.error("You don't have permission for this action");
//         break;

//       case 404: // Not Found
//         message.error("Resource not found");
//         break;

//       case 429: // Too Many Requests
//         message.error("Too many requests. Please slow down.");
//         break;

//       case 500: // Server Error
//         message.error("Server error. Please try again later.");
//         break;

//       default:
//         // Network errors
//         if (error.code === "ECONNABORTED") {
//           message.error("Request timeout. Please try again.");
//         } else if (!error.response) {
//           message.error("Network error. Please check your connection.");
//         } else {
//           message.error(errorMessage);
//         }
//     }

//     return Promise.reject(error);
//   }
// );

// // Token refresh logic
// const refreshTokenAndRetry = async (originalRequest) => {
//   try {
//     const refreshToken = localStorage.getItem("refreshToken");
//     const response = await API.post("/auth/refresh", { refreshToken });
    
//     localStorage.setItem("facultyToken", response.data.token);
//     localStorage.setItem("refreshToken", response.data.refreshToken);
    
//     originalRequest.headers.Authorization = `Bearer ${response.data.token}`;
//     return API(originalRequest);
//   } catch (error) {
//     handleUnauthorized();
//     return Promise.reject(error);
//   }
// };

// // Handle unauthorized access
// const handleUnauthorized = () => {
//   message.warning("Session expired. Please log in again.");
//   localStorage.removeItem("facultyToken");
//   localStorage.removeItem("refreshToken");
  
//   // Redirect to login while preserving intended destination
//   const currentPath = window.location.pathname;
//   if (!currentPath.includes("/faculty/login")) {
//     window.location.href = `/faculty/login?redirect=${encodeURIComponent(currentPath)}`;
//   }
// };

// // Add progress tracking for file uploads
// API.uploadFile = async (url, file, onUploadProgress) => {
//   const formData = new FormData();
//   formData.append("file", file);

//   return API.post(url, formData, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//     onUploadProgress,
//   });
// };

// export default API;



// import axios from 'axios';

// const API = axios.create({
//   baseURL: "http://localhost:5000/api",
//   timeout: 10000,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export default API;

import axios from 'axios';
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
