import React from "react";
import { Routes, Route } from "react-router-dom";
import Login_page from "./Login_page";
import Dashboard from "./Dashboard";
import Error_dash from "./Error_dash";
import Sign_up from "./Sign_up";
import User_Profile from "./User_Profile";
import Clock from "./Clock";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login_page />} />
      <Route path="/Dashboard" element={<Dashboard />} />
      <Route path="/Error_dash" element={<Error_dash />} />
      <Route path="/Sign_up" element={<Sign_up />} />
      <Route path="/Dashboard/:id" element={<User_Profile />} />
    </Routes>
    // <Clock/>
  );
}

export default App;
