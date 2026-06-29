import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Properties.css";
import { getProperties } from "../api/api";

const Properties = () => {
  const IMAGE_BASE = "http://127.0.0.1:8000";

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const data = await getProperties();
      setProperties(data || []);
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="properties-container">
        <h2>Loading Properties...</h2>
      </div>
    );
  }

  return (
    <div className="properties-container">
      <div className="properties-header">
        <h1>Available Properties</h1>

      </div>

      {properties.length === 0 ? (
        <div className="no-properties">
          <h2>No Properties Found</h2>
        </div>
      ) : (
        <div className="properties-grid">
          {properties.map((property) => (
            <div className="property-card" key={property.id}>

              {/* IMAGE */}
              <img
                src={
                  property.image
                    ? `${IMAGE_BASE}${property.image}`
                    : "https://via.placeholder.com/400x250?text=No+Image"
                }
                alt={property.title}
              />

              <div className="property-content">

                {/* TITLE */}
                <h2>{property.title || "No Title"}</h2>

                {/* LOCATION (FIXED) */}
                <p>
                  <strong>Location:</strong>{" "}
                  {property.city || property.address || "N/A"}
                </p>

                {/* PRICE */}
                <p>
                  <strong>Price:</strong> ${property.price || "N/A"}
                </p>

                {/* TYPE (fallback) */}
                <p>
                  <strong>Type:</strong> {property.property_type || "House"}
                </p>

                {/* BUTTONS */}
                <div className="property-buttons">
                  <Link
                    to={`/properties/${property.id}`}
                    className="details-btn"
                  >
                    View Details
                  </Link>

                  <Link
                    to={`/properties/edit/${property.id}`}
                    className="edit-btn"
                  >
                    Edit
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Properties;