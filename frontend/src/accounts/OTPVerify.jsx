import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { verifyOTP } from "../api/api";

const OTPVerify = () => {

    const [otp, setOtp] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    // ✅ auto-load email from register step
    useEffect(() => {
        const savedEmail = localStorage.getItem("pendingEmail");
        if (savedEmail) {
            setEmail(savedEmail);
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const res = await verifyOTP({ email, otp });

            // ✅ success case
            if (res?.status === "success" || res?.message) {

                setMessage("OTP verified successfully!");

                // remove temp email
                localStorage.removeItem("pendingEmail");

                // redirect to login or home
                setTimeout(() => {
                    navigate("/login");
                }, 1000);
            }

            // ❌ error case
            else {
                setMessage(res?.error || res?.detail || "Invalid OTP");
            }

        } catch (error) {
            setMessage("Server error. Try again.");
        }

        setLoading(false);
    };

    return (
        <div className="otp-container">

            <form className="otp-form" onSubmit={handleSubmit}>

                <h2>Verify OTP</h2>

                {/* email locked (better UX) */}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    disabled
                />

                <input
                    type="text"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                    maxLength={6}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Verifying..." : "Verify OTP"}
                </button>

                {message && <p className="message">{message}</p>}

            </form>

        </div>
    );
};

export default OTPVerify;