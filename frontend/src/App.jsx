// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './components/Home';
// import PlacementProcedure from './components/PlacementProcedure';
// import AlumniSuccess from './components/AlumniSuccess';
// import Contact from './components/Contact';
// import CompanyVisits from './components/CompanyVisits';
// import Footer from './components/Footer';
// import TechnicalProblems from './components/TechnicalProblems';
// import UserList from './UserList';
// import UserDetails from './UserDetails';
// import ReviewModal from './components/ReviewModal';
// import AuthModal from './components/AuthModal';
// import SignUp from './components/SignUp';

// import Login from './components/Login';
// import Profile from './components/Profile';

// function App() {
//   return (
//     <Router>
//       <div className="flex flex-col min-h-screen">
//         <Navbar />
//         {/* ✅ Reduced margin for better spacing */}
//         <main className="flex-grow mt-10 sm:mt-12 md:mt-14 lg:mt-16">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/company-visits" element={<CompanyVisits />} />
//             <Route path="/placement-procedure" element={<PlacementProcedure />} />
//             <Route path="/alumni-success" element={<AlumniSuccess />} />
//             <Route path="/contact-placement-cell" element={<Contact />} />
//             <Route path="/review" element={<ReviewModal/>} />
//             <Route path="/signup" element={<SignUp/>} />
//             <Route path="/login" element={<Login/>} />
//             <Route path="/auth" element={<AuthModal/>} />

//             <Route path="/technical-problems" element={<TechnicalProblems />} />

//             <Route path="/userlist" element={<UserList />} />
//         <Route path="/user-details/:userId" element={<UserDetails />} />
//         <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './components/Home';
// import PlacementProcedure from './components/PlacementProcedure';
// import AlumniSuccess from './components/AlumniSuccess';
// import Contact from './components/Contact';
// import CompanyVisits from './components/CompanyVisits';
// import Footer from './components/Footer';
// import TechnicalProblems from './components/TechnicalProblems';
// import UserList from './UserList';
// import UserDetails from './UserDetails';
// import ReviewModal from './components/ReviewModal';
// import AuthModal from './components/AuthModal';
// import SignUp from './components/SignUp';
// import Login from './components/Login';
// import Profile from './components/Profile';
// import EditReview from './components/EditReview';
// import CompanyList from './components/CompanyList';
// import RoleSelectionPopup from "./components/RoleSelectionPopup.jsx";
// import FacultySignupForm from "./components/FacultySignupForm";
// import FacultyLoginForm from "./components/FacultyLoginForm";

// function App() {
//   return (
//     <Router>
//       <div className="flex flex-col min-h-screen">
//         <Navbar />
//         <main className="flex-grow mt-10 sm:mt-12 md:mt-14 lg:mt-16">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/company-visits" element={<CompanyVisits />} />
//             <Route path="/placement-procedure" element={<PlacementProcedure />} />
//             <Route path="/alumni-success" element={<AlumniSuccess />} />
//             <Route path="/contact-placement-cell" element={<Contact />} />
//             <Route path="/review" element={<ReviewModal />} />
//             <Route path="/student/signup" element={<SignUp />} />
//             <Route path="/student/login" element={<Login />} />
//             <Route path="/auth" element={<AuthModal />} />
//             <Route path="/technical-problems" element={<TechnicalProblems />} />
//             <Route path="/userlist" element={<UserList />} />
//             <Route path="/user-details/:userId" element={<UserDetails />} />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/edit-review/:reviewId" element={<EditReview />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/company-list" element={<CompanyList />} />
//             <Route path="/role-selection" element={<RoleSelectionPopup />} />
//             <Route path="/faculty-signup" element={<FacultySignupForm />} />
//             <Route path="/faculty/login" element={<FacultyLoginForm />} />

//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./components/Home";
// import PlacementProcedure from "./components/PlacementProcedure";
// import AlumniSuccess from "./components/AlumniSuccess";
// import Contact from "./components/Contact";
// import CompanyVisits from "./components/CompanyVisits";
// import Footer from "./components/Footer";
// import TechnicalProblems from "./components/TechnicalProblems";
// import UserList from "./UserList";
// import UserDetails from "./UserDetails";
// import ReviewModal from "./components/ReviewModal";
// import AuthModal from "./components/AuthModal";
// import SignUp from "./components/SignUp";
// import Login from "./components/Login";
// import Profile from "./components/Profile";
// import EditReview from "./components/EditReview";
// import CompanyList from "./components/CompanyList";
// import RoleSelectionPopup from "./components/RoleSelectionPopup";
// import FacultySignupForm from "./components/FacultySignupForm";
// import FacultyLoginForm from "./components/FacultyLoginForm";
// import FacultyDashboard from './components/FacultyDashboard'; // adjust path as needed

// function App() {
//   const [showRolePopup, setShowRolePopup] = useState(false);
//   const [authType, setAuthType] = useState("");

//   const handleAuthButtonClick = (type) => {
//     setAuthType(type);
//     setShowRolePopup(true);
//   };

//   return (
//     <Router>
//       <div className="flex flex-col min-h-screen">
//         <Navbar onAuthButtonClick={handleAuthButtonClick} />

//         {/* Role Selection Popup (rendered as overlay) */}
//         {showRolePopup && (
//           <RoleSelectionPopup
//             authType={authType}
//             onClose={() => setShowRolePopup(false)}
//           />
//         )}

//         <main className="flex-grow mt-10 sm:mt-12 md:mt-14 lg:mt-16">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/company-visits" element={<CompanyVisits />} />
//             <Route
//               path="/placement-procedure"
//               element={<PlacementProcedure />}
//             />
//             <Route path="/alumni-success" element={<AlumniSuccess />} />
//             <Route path="/contact-placement-cell" element={<Contact />} />
//             <Route path="/review" element={<ReviewModal />} />
//             <Route path="/student/signup" element={<SignUp />} />
//             <Route path="/student/login" element={<Login />} />
//             <Route path="/auth" element={<AuthModal />} />
//             <Route path="/technical-problems" element={<TechnicalProblems />} />
//             <Route path="/userlist" element={<UserList />} />
//             <Route path="/user-details/:userId" element={<UserDetails />} />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/edit-review/:reviewId" element={<EditReview />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/company-list" element={<CompanyList />} />
//             <Route path="/faculty/signup" element={<FacultySignupForm />} />
//             <Route path="/faculty/login" element={<FacultyLoginForm />} />
//             {/* Protected faculty routes */}
//             {/* <Route element={<FacultyProtectedRoute />}>
//               <Route path="/faculty/dashboard" element={<FacultyDashboard />} /> */}
//               {/* Add other faculty routes here */}
//             {/* </Route>

//             {/* Redirects */}
//             {/* <Route
//               path="/faculty"
//               element={<Navigate to="/faculty/login" replace />}
//             /> * */}
//             <Route path="/faculty/dashboard" element={<FacultyDashboard />} />

//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;

import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import PlacementProcedure from "./components/PlacementProcedure";
import AlumniSuccess from "./components/AlumniSuccess";
import Contact from "./components/Contact";
import CompanyVisits from "./components/CompanyVisits";
import Footer from "./components/Footer";
import TechnicalProblems from "./components/TechnicalProblems";
import UserList from "./UserList";
import UserDetails from "./UserDetails";
import ReviewModal from "./components/ReviewModal";
import AuthModal from "./components/AuthModal";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Profile from "./components/Profile";
import EditReview from "./components/EditReview";
import CompanyList from "./components/CompanyList";
import RoleSelectionPopup from "./components/RoleSelectionPopup";
import FacultySignupForm from "./components/FacultySignupForm";
import FacultyLoginForm from "./components/FacultyLoginForm";
import FacultyDashboard from "./components/FacultyDashboard";

function App() {
  const [showRolePopup, setShowRolePopup] = useState(false);
  const [authType, setAuthType] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); // 👈 add loading state

  // ✅ Check token on first load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
    setLoading(false); // mark check complete
  }, []);

  const handleAuthButtonClick = (type) => {
    setAuthType(type);
    setShowRolePopup(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  if (loading) {
    // 👇 Show nothing or loader while checking token
    return (
      <div className="flex items-center justify-center h-screen text-xl text-gray-600">
        Checking session...
      </div>
    );
  }

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar
          onAuthButtonClick={handleAuthButtonClick}
          onLogout={handleLogout}
        />

        {/* Role Selection Popup */}
        {showRolePopup && (
          <RoleSelectionPopup
            authType={authType}
            onClose={() => setShowRolePopup(false)}
          />
        )}

        <main className="flex-grow mt-10 sm:mt-12 md:mt-14 lg:mt-16">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/company-visits" element={<CompanyVisits />} />
            <Route
              path="/placement-procedure"
              element={<PlacementProcedure />}
            />
            <Route path="/alumni-success" element={<AlumniSuccess />} />
            <Route path="/contact-placement-cell" element={<Contact />} />
            <Route path="/student/signup" element={<SignUp />} />
            <Route
              path="/student/login"
              element={<Login setIsAuthenticated={setIsAuthenticated} />}
            />
            <Route path="/auth" element={<AuthModal />} />
            <Route path="/technical-problems" element={<TechnicalProblems />} />
            <Route path="/userlist" element={<UserList />} />
            <Route path="/user-details/:userId" element={<UserDetails />} />
            <Route path="/edit-review/:reviewId" element={<EditReview />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/company-list" element={<CompanyList />} />
            <Route path="/faculty/signup" element={<FacultySignupForm />} />
            <Route
              path="/faculty/login"
              element={
                <FacultyLoginForm setIsAuthenticated={setIsAuthenticated} />
              }
            />

            {/* ✅ Protected Routes */}
            <Route
              path="/review"
              element={
                isAuthenticated ? (
                  <ReviewModal />
                ) : (
                  <Navigate to="/student/login" />
                )
              }
            />
            <Route
              path="/profile"
              element={
                isAuthenticated ? <Profile /> : <Navigate to="/student/login" />
              }
            />
            <Route
              path="/faculty/dashboard"
              element={
                isAuthenticated ? (
                  <FacultyDashboard />
                ) : (
                  <Navigate to="/faculty/login" />
                )
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;

// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { message } from "antd";

// // Core Components
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./components/Home";
// import RoleSelectionPopup from "./components/RoleSelectionPopup";

// // Public Components
// import PlacementProcedure from "./components/PlacementProcedure";
// import AlumniSuccess from "./components/AlumniSuccess";
// import Contact from "./components/Contact";
// import CompanyVisits from "./components/CompanyVisits";
// import TechnicalProblems from "./components/TechnicalProblems";
// import ReviewModal from "./components/ReviewModal";
// import AuthModal from "./components/AuthModal";
// import CompanyList from "./components/CompanyList";
// import EditReview from "./components/EditReview";

// // Auth Components
// import SignUp from "./components/SignUp";
// import Login from "./components/Login";
// import Profile from "./components/Profile";

// // Faculty Components
// import FacultySignupForm from "./components/FacultySignupForm";
// import FacultyLoginForm from "./components/FacultyLoginForm";
// import FacultyDashboard from "./components/FacultyDashboard";
// import ProtectedRoute from "./components/ProtectedRoute";

// // Data Components
// import UserList from "./UserList";
// import UserDetails from "./UserDetails";

// function App() {
//   const [showRolePopup, setShowRolePopup] = useState(false);
//   const [authType, setAuthType] = useState("");

//   const handleAuthButtonClick = (type) => {
//     setAuthType(type);
//     setShowRolePopup(true);
//   };

//   return (
//     <Router>
//       <div className="flex flex-col min-h-screen">
//         <Navbar onAuthButtonClick={handleAuthButtonClick} />

//         {showRolePopup && (
//           <RoleSelectionPopup
//             authType={authType}
//             onClose={() => setShowRolePopup(false)}
//           />
//         )}

//         <main className="flex-grow mt-10 sm:mt-12 md:mt-14 lg:mt-16">
//           <Routes>
//             {/* Public Routes */}
//             <Route path="/" element={<Home />} />
//             <Route path="/company-visits" element={<CompanyVisits />} />
//             <Route path="/placement-procedure" element={<PlacementProcedure />} />
//             <Route path="/alumni-success" element={<AlumniSuccess />} />
//             <Route path="/contact-placement-cell" element={<Contact />} />
//             <Route path="/review" element={<ReviewModal />} />
//             <Route path="/technical-problems" element={<TechnicalProblems />} />
//             <Route path="/company-list" element={<CompanyList />} />
//             <Route path="/contact" element={<Contact />} />

//             {/* Authentication Routes */}
//             <Route path="/student/signup" element={<SignUp />} />
//             <Route path="/student/login" element={<Login />} />
//             <Route path="/auth" element={<AuthModal />} />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/edit-review/:reviewId" element={<EditReview />} />

//             {/* Data Routes */}
//             <Route path="/userlist" element={<UserList />} />
//             <Route path="/user-details/:userId" element={<UserDetails />} />

//             {/* Faculty Routes */}
//             <Route path="/faculty/signup" element={<FacultySignupForm />} />
//             <Route path="/faculty/login" element={<FacultyLoginForm />} />

//             {/* Protected Faculty Routes */}
//             <Route element={<ProtectedRoute />}>
//               <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
//             </Route>

//             {/* Redirects */}
//             <Route path="/faculty" element={<Navigate to="/faculty/login" replace />} />

//             {/* 404 Fallback */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>

//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;
