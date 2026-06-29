import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../api/api'

function Register() {

  const [formdata, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const data = await registerUser(formdata)

      // ✅ SUCCESS CASE (OTP sent)
      if (data.message) {
        setMessage("OTP sent to your email for verification")

        // email store for OTP page
        localStorage.setItem("pendingEmail", formdata.email)

        // reset form
        setFormData({ username: '', email: '', password: '' })

        // go to OTP page
        navigate('/otp-verify')
      }

      // ❌ ERROR CASE
      else if (data.detail || data.error) {
        setMessage(data.detail || data.error || "Registration failed")
      }

    } catch (error) {
      setMessage("Server error. Please try again.")
    }

    setLoading(false)
  }

  return (
    <div className="register-container">

      <div className="register-card">
        <h2>Create Account</h2>

        <p className="register-subtitle">
          Register to continue to Property Management System
        </p>

        {message && (
          <p className="register-message">{message}</p>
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
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formdata.email}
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
            type="submit"
            className="register-btn"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

      </div>

    </div>
  )
}

export default Register