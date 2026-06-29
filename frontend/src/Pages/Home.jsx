import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    const IsAuthenticated = false;

    return (
        <>

            {/* Hero Section */}

            <section className="hero">

                <div className="hero-content">

                    <h1>
                        Manage Your Properties <br />
                        Smarter & Faster
                    </h1>

                    <p>
                        A complete Property Management System to manage
                        properties, tenants, owners, payments and reports
                        from one powerful dashboard.
                    </p>

                    <div className="hero-buttons">
                        {
                            IsAuthenticated ? (
                                <>
                                    <Link to="/register" className="hero-btn primary">
                                        Properties
                                    </Link>
                                </>

                            ) : (
                                <>
                                    <Link to="/register" className="hero-btn primary">
                                        Get Started
                                    </Link>

                                    <Link to="/login" className="hero-btn secondary">
                                        Login
                                    </Link>
                                </>
                            )
                        }


                    </div>

                </div>

                <div className="hero-image">

                    <img
                        src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80"
                        alt="Property"
                    />

                </div>

            </section>

            {/* Features */}

            <section className="features">

                <h2>Powerful Features</h2>

                <div className="feature-grid">

                    <div className="feature-card">
                        <h3>🏠 Property Management</h3>
                        <p>
                            Add, edit and organize all residential and commercial properties.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>👥 Tenant Management</h3>
                        <p>
                            Store tenant information, agreements and rental history.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>💳 Payment Tracking</h3>
                        <p>
                            Monitor rent payments and pending invoices with ease.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>📊 Reports</h3>
                        <p>
                            Generate financial and property reports instantly.
                        </p>
                    </div>

                </div>

            </section>

            {/* Stats */}

            <section className="stats">

                <div className="stat">
                    <h2>500+</h2>
                    <p>Properties Managed</p>
                </div>

                <div className="stat">
                    <h2>1200+</h2>
                    <p>Happy Tenants</p>
                </div>

                <div className="stat">
                    <h2>98%</h2>
                    <p>Client Satisfaction</p>
                </div>

                <div className="stat">
                    <h2>24/7</h2>
                    <p>Support</p>
                </div>

            </section>

            {/* Why Choose */}

            <section className="why-us">

                <h2>Why Choose Our Platform?</h2>

                <p>
                    Simplify your workflow with an intuitive dashboard,
                    secure authentication, real-time updates and complete
                    property management tools designed for landlords,
                    agencies and property managers.
                </p>

            </section>

            {/* CTA */}

            <section className="cta">

                <h2>Ready to Manage Your Properties?</h2>

                <p>
                    Join today and take complete control of your property business.
                </p>

                <Link to="/register" className="cta-btn">
                    Create Free Account
                </Link>

            </section>

        </>
    );
}

export default Home;