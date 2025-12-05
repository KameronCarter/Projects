import { useState } from "react";
import axios from "axios";
import { useAuth } from "../components/AuthContext";
import './Pages.css';
import Navbar from "../components/Navbar.jsx";

function ListingForm() {
    const [pictures, setPictures] = useState([""]);
    const [address, setAddress] = useState("");
    const [location, setLocation] = useState("");
    const [contact, setContact] = useState({  //creates object to hold contact info
        name: "",
        email: "",
        phoneNumber: ""
    });
    const [error, setError] = useState("");
    const { user } = useAuth(); // to get userId for listing

    const addPictureField = () => {
        setPictures([...pictures, ""]);  //...pictures allows for adding new picture fields while keeping existing ones (prevents overwriting)
    };

    const updatePicture = (index, value) => { //passes index and value to update specific picture field
        const updated = [...pictures];
        updated[index] = value;
        setPictures(updated);
    };

    const removePicture = (index) => {
        setPictures(pictures.filter((_, i) => i !== index)); //deletes picture field by filtering out the one at the given index
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const payload = { pictures, address, location, contact, userId: user._id }; //stores all data to be sent to backend

        axios.post("http://localhost:3001/api/listing", payload)
            .then(result => console.log(result))
            .catch(err => {
                if (err.response?.data?.error) {
                    setError(err.response.data.error);
                } else {
                    setError("An unexpected error occurred.");
                }
            });
    };

    return (
        <>
            {user.type === true ? ( // only sellers (agree=true) can create listings so only they can see the form
                <>
                    <Navbar />
                    <div className="container mt-5">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h2 className="card-title text-center mb-4">Create Listing</h2>

                                {error && <div className="alert alert-danger">{error}</div>}

                                <form onSubmit={handleSubmit}>
                                    {/* Pictures */}
                                    <div className="mb-3">
                                        <label className="form-label">Pictures (URLs)</label>
                                        {pictures.map((pic, i) => (
                                            <div key={i} className="d-flex mb-2">
                                                <input
                                                    type="text"
                                                    className="form-control me-2"
                                                    placeholder="Image URL"
                                                    value={pic}
                                                    onChange={(e) => updatePicture(i, e.target.value)}
                                                />
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-danger"
                                                    onClick={() => removePicture(i)}
                                                    disabled={pictures.length === 1} // always keep at least one field
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        ))}
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary btn-sm"
                                            onClick={addPictureField}
                                        >
                                            + Add another picture
                                        </button>
                                    </div>

                                    {/* Address */}
                                    <div className="mb-3">
                                        <label className="form-label">Address</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            required
                                        />
                                    </div>

                                    {/* Location */}
                                    <div className="mb-3">
                                        <label className="form-label">Location</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={location}
                                            onChange={(e) => setLocation(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <h4>Contact Information</h4>

                                    {/* Contact Name */}
                                    <div className="mb-3">
                                        <label className="form-label">Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={contact.name}
                                            onChange={(e) => setContact({ ...contact, name: e.target.value })}
                                            required
                                        />
                                    </div>

                                    {/* Contact Email */}
                                    <div className="mb-3">
                                        <label className="form-label">Email</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            value={contact.email}
                                            onChange={(e) => setContact({ ...contact, email: e.target.value })}
                                            required
                                        />
                                    </div>

                                    {/* Contact Phone */}
                                    <div className="mb-3">
                                        <label className="form-label">Phone Number</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={contact.phoneNumber}
                                            onChange={(e) => setContact({ ...contact, phoneNumber: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-custom w-100">
                                        Submit Listing
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <h1 className="text-center mt-5">Not the Right Account Type</h1>
            )}
        </>
    );
}

export default ListingForm;
