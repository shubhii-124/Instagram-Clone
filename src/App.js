// import SignUp from "./components/SignUp.js";
// import SignIn from "./components/SignIn.js";
// import Profile from "./components/Profile.js";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import Createpost from "./components/Createpost";
// import { LoginContext } from "./context/LoginContext";
// //import Modal from "./components/Modal";
// //import UserProfie from "./components/UserProfile";
// //import MyFolliwngPost from "./components/MyFollowingPost";

// function App() {
//   const [userLogin, setUserLogin] = useState(false);
//   const [modalOpen, setModalOpen] = useState(false);
//   return (
//     <BrowserRouter>
//       <div className="App">
//         <LoginContext.Provider value={{ setUserLogin, setModalOpen }}>
//           <Navbar login={userLogin} />
//           <Routes>
//             <Route path="/" element={<Home />}></Route>
//             <Route path="/signup" element={<SignUp />}></Route>
//             <Route path="/signin" element={<SignIn />}></Route>
//             <Route exact path="/profile" element={<Profie />}></Route>
//             <Route path="/createPost" element={<Createpost />}></Route>
//             <Route path="/profile/:userid" element={<UserProfie />}></Route>
//             <Route path="/followingpost" element={<MyFolliwngPost />}></Route>
//           </Routes>
//           <ToastContainer theme="dark" />

//           {modalOpen && <Modal setModalOpen={setModalOpen}></Modal>}
//         </LoginContext.Provider>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;
// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// import Navbar from "./components/Navbar";
// import Home from "./components/home";
// import SignIn from "./components/SignIn";
// import SignUp from "./components/SignUp";
// import Profile from "./components/Profile";
// import CreatePost from "./components/Createpost";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />
//       <ToastContainer theme="dark" />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/signin" element={<SignIn />} />
//         <Route path="/signup" element={<SignUp />} />
//         <Route path="/profile" element={<Profile />} />
//         <Route path="/create" element={<CreatePost />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Home from "./components/home";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Profile from "./components/Profile";
import CreatePost from "./components/Createpost";

import { LoginContext } from "./context/LoginContext";

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <LoginContext.Provider value={{ modalOpen, setModalOpen }}>
      <BrowserRouter>
        <Navbar />
        <ToastContainer theme="dark" />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create" element={<CreatePost />} />
        </Routes>
      </BrowserRouter>
    </LoginContext.Provider>
  );
}

export default App;
