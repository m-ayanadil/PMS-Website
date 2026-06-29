import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProperties } from "../api/api";
import { deleteProperty } from "../api/api";

const Dashboard = () => {
    const IMAGE_BASE = "http://127.0.0.1:8000";


    const navigate = useNavigate();

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    const access = localStorage.getItem("access");

    useEffect(() => {
        if (!access) {
            navigate("/login");
        }

        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const data = await getProperties();
            setProperties(data || []);
        } catch (error) {
            console.log(error);
        }
        setLoading(false);
    };

    const handleLogout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        navigate("/login");
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this property?");

        if (!confirmDelete) return;

        try {
            const success = await deleteProperty(id);

            if (success) {
                setProperties((prev) => prev.filter((item) => item.id !== id));
                alert("Property deleted successfully");
            } else {
                alert("Failed to delete property");
            }
        } catch (error) {
            console.log(error);
            alert("Error deleting property");
        }
    };

    return (
        <div className="dashboard">

            {/* TOP BAR */}
            <div className="dashboard-topbar">
                <h2>🏠 Property Management System</h2>

                <div className="topbar-actions">
                    <button onClick={() => navigate("/add-property")}>
                        + Add Property
                    </button>

                    <button onClick={handleLogout} className="logout">
                        Logout
                    </button>
                </div>
            </div>

            {/* STATS */}
            <div className="stats-container">

                <div className="stat-card">
                    <h3>Total Properties</h3>
                    <p>{properties.length}</p>
                </div>

                <div className="stat-card">
                    <h3>Active Listings</h3>
                    <p>{properties.length}</p>
                </div>

                <div className="stat-card">
                    <h3>System Status</h3>
                    <p>🟢 Running</p>
                </div>

            </div>

            {/* CONTENT */}
            <div className="dashboard-content">

                <h3>📋 All Properties</h3>

                {loading ? (
                    <p>Loading properties...</p>
                ) : (
                    <div className="property-grid">

                        {properties.map((item, index) => (
                            <div className="property-card" key={index}>

                                {/* IMAGE */}
                                <img
                                    src={
                                        item.image
                                            ? `${IMAGE_BASE}${item.image}`
                                            : "https://via.placeholder.com/400x250?text=No+Image"
                                    }
                                    alt={item.title}
                                    style={{
                                        width: "100%",
                                        height: "180px",
                                        objectFit: "cover",
                                        borderRadius: "8px",
                                        marginBottom: "10px"
                                    }}
                                />

                                <h4>{item.title || "Property Title"}</h4>

                                <p>
                                    {item.description?.slice(0, 80) || "No description available"}
                                </p>

                                <div className="price">
                                    💰 {item.price || "N/A"}
                                </div>

                                <div className="card-buttons">
                                    <button onClick={() => navigate(`/properties/${item.id}`)}>
                                        View
                                    </button>

                                    <button onClick={() => navigate(`/edit/${item.id}`)}>
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        style={{ background: "red", color: "white" }}
                                    >
                                        Delete
                                    </button>
                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
};

export default Dashboard;