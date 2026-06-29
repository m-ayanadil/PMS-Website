import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";
import "./Accounts.css";

function Login() {

    const [formdata, setFormData] = useState({
        username: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formdata,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const data = await loginUser(formdata);

            // ✅ SUCCESS
            if (data?.access) {
                localStorage.setItem("access", data.access);
                localStorage.setItem("refresh", data.refresh);

                setMessage("Login successful!");

                // redirect
                setTimeout(() => {
                    navigate("/dashboard");
                }, 800);
            }

            // ❌ ERROR
            else {
                setMessage(
                    data?.detail ||
                    data?.error ||
                    "Invalid username or password"
                );

                setFormData({
                    username: "",
                    password: ""
                });
            }

        } catch (error) {
            setMessage("Server error. Please try again.");
        }

        setLoading(false);
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h2>Welcome Back 👋</h2>

                <p className="login-subtitle">
                    Login to access your Property Management Dashboard
                </p>

                {message && (
                    <p className="login-message">{message}</p>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            name="username"
                            placeholder="Enter Username"
                            value={formdata.username}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Password"
                            value={formdata.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        className="login-btn"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                </form>

                <div className="login-footer">

                    <p>
                        Don't have an account?{" "}
                        <Link to="/register" className="login-link">
                            Sign Up
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;