import { useState } from "react";
import { addProperty } from "../api/api";
import "./PropertyForms.css";

function PropertyAdd() {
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

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (name === "image") {
            setProperty({
                ...property,
                image: files[0],
            });
        } else {
            setProperty({
                ...property,
                [name]: value,
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();

        formData.append("title", property.title);
        formData.append("image", property.image);
        formData.append("bedrooms", property.bedrooms);
        formData.append("bathrooms", property.bathrooms);
        formData.append("address", property.address);
        formData.append("city", property.city);
        formData.append("price", property.price);
        formData.append("description", property.description);

        try {
            const data = await addProperty(formData);

            console.log("SUCCESS:", data);
            console.log(property.image);
            alert("Property added successfully!");

            // reset form
            setProperty({
                title: "",
                image: null,
                bedrooms: "",
                bathrooms: "",
                address: "",
                city: "",
                price: "",
                description: "",
            });

        } catch (error) {
            console.log("ERROR:", error.message);
            alert(error.message || "Something went wrong!");
        }

        setLoading(false);
    };

    return (
        <div className="property-container">
            <div className="property-card">

                <h2>Add New Property</h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            name="title"
                            value={property.title}
                            onChange={handleChange}
                            placeholder="Enter property title"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Image</label>
                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            onChange={handleChange}
                            required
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
                        {loading ? "Adding..." : "Add Property"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default PropertyAdd;