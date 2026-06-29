import { Route, Routes } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";

import Register from "./accounts/Register";
import Login from "./accounts/Login";
import OTPVerify from "./accounts/OTPVerify";
import Dashboard from "./accounts/Dashboard";

import Home from "./Pages/Home";

import Properties from "./Property/Properties";
import PropertyAdd from "./Property/PropertyAdd";
import PropertyUpdate from "./Property/PropertyUpdate";
import PropertyDelete from "./Property/PropertyDelete";
import SingleProperty from "./Property/SingleProperty";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Auth Pages */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp-verify" element={<OTPVerify />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Main Pages */}
        <Route path="/" element={<Home />} />

        {/* Property CRUD */}
        <Route path="/properties" element={<Properties />} />
        <Route path="/add-property" element={<PropertyAdd />} />
        <Route path="/edit/:id" element={<PropertyUpdate />} />
        <Route path="/delete/:id" element={<PropertyDelete />} />
        <Route path="/properties/:id" element={<SingleProperty />} />
      </Routes>
    </>
  );
}

export default App;