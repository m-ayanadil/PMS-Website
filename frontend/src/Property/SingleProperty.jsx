import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProperties } from "../api/api";
import "./SingleProperty.css";

const SingleProperty = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const IMAGE_BASE = "http://127.0.0.1:8000";

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const data = await getProperties();
      const single = data?.find((item) => String(item.id) === String(id));
      setProperty(single || null);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="sp-loading">Loading property...</div>;
  }

  if (!property) {
    return (
      <div className="sp-notfound">
        <h2>Property not found</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="sp-container">

      {/* Back Button */}
      <button className="sp-back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      {/* Title */}
      <h1 className="sp-title">{property.title}</h1>

      {/* Image */}
      <div className="sp-image-wrapper">
        <img
          className="sp-image"
          src={
            property.image
              ? `${IMAGE_BASE}${property.image}`
              : "https://via.placeholder.com/900x400?text=No+Image"
          }
          alt={property.title}
        />
      </div>

      {/* Info Section */}
      <div className="sp-info">

        <div className="sp-row">
          <span className="sp-label">💰 Price:</span>
          <span className="sp-value">{property.price}</span>
        </div>

        <div className="sp-row">
          <span className="sp-label">📍 Location:</span>
          <span className="sp-value">
            {property.city || property.address || "N/A"}
          </span>
        </div>

        <div className="sp-row">
          <span className="sp-label">🏠 Type:</span>
          <span className="sp-value">
            {property.property_type || "House"}
          </span>
        </div>

        <div className="sp-description">
          <h3>Description</h3>
          <p>{property.description || "No description available"}</p>
        </div>

      </div>

    </div>
  );
};

export default SingleProperty;