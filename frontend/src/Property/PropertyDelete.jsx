import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./PropertyForms.css";
import { deleteProperty } from "../api/api";

function PropertyDelete() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        setLoading(true);

        try {
            const success = await deleteProperty(id);

            if (success) {
                alert("Property deleted successfully!");
                navigate("/properties");
            } else {
                alert("Delete failed!");
            }

        } catch (error) {
            console.log("Delete error:", error);
            alert("Something went wrong!");
        }

        setLoading(false);
    };

    return (
        <div className="delete-container">
            <div className="delete-card">

                <h2>Delete Property</h2>

                <p>
                    Are you sure you want to delete this property?
                    This action cannot be undone.
                </p>

                <div className="delete-buttons">

                    <button
                        className="cancel-btn"
                        onClick={() => navigate(-1)}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        className="delete-btn"
                        onClick={handleDelete}
                        disabled={loading}
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </button>

                </div>

            </div>
        </div>
    );
}

export default PropertyDelete;