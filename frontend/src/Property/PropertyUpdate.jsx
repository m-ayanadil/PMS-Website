import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProperty, updateProperty } from "../api/api";
import "./PropertyForms.css";

function PropertyUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState({
    title: "",
    image: null,
    bedrooms: "",
    bathrooms: "",
    address: "",
    city: "",
    price: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const res = await getProperty(id);

      // 🔥 SAFE DATA HANDLING (important fix)
      const p = res?.data || res;

      console.log("EDIT PROPERTY DATA:", p);

      setProperty({
        title: p?.title || "",
        image: null, // old image keep optional
        bedrooms: p?.bedrooms || "",
        bathrooms: p?.bathrooms || "",
        address: p?.address || "",
        city: p?.city || "",
        price: p?.price || "",
        description: p?.description || "",
      });
    } catch (error) {
      console.log("Error fetching property:", error);
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setProperty((prev) => ({
        ...prev,
        image: files[0],
      }));
    } else {
      setProperty((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("title", property.title);
      formData.append("bedrooms", property.bedrooms);
      formData.append("bathrooms", property.bathrooms);
      formData.append("address", property.address);
      formData.append("city", property.city);
      formData.append("price", property.price);
      formData.append("description", property.description);

      // image optional
      if (property.image) {
        formData.append("image", property.image);
      }

      const res = await updateProperty(id, formData);

      console.log("UPDATED:", res);

      alert("Property updated successfully!");
      navigate("/properties");

    } catch (error) {
      console.log("Update error:", error);
      alert("Update failed!");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <h3 className="loading">Loading property...</h3>;
  }

  return (
    <div className="property-container">
      <div className="property-card">

        <h2>Update Property</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={property.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Change Image (optional)</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Bedrooms</label>
              <input
                type="number"
                name="bedrooms"
                value={property.bedrooms}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Bathrooms</label>
              <input
                type="number"
                name="bathrooms"
                value={property.bathrooms}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea
              name="address"
              value={property.address}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={property.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={property.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={property.description}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <button
            type="submit"
            className="add-property-btn"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Property"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default PropertyUpdate;