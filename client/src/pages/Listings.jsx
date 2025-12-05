import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../components/AuthContext";
import './Pages.css';
import './Listings.css';
import Navbar from "../components/Navbar.jsx";

function Listings() {
    const { user } = useAuth(); // can be used if you want to filter listings by user
    const [listings, setListings] = useState([]);
    const userId = user._id;

    useEffect(() => {
        if (!user?._id) return; //Handles case where user is not defined (If not logged in and somehow got to the page)

        axios.get(`http://localhost:3001/getListings?userId=${user._id}`)  //uses userId to fetch only listings created by that user
            .then(res => {
                console.log("Listings from backend:", res.data);
                setListings(res.data);
            })
            .catch(err => console.error(err));
    }, [user]);

    const handleDelete = (id) => {   //Deletes listing by its id and updates the map to remove it from the UI
        axios.delete(`http://localhost:3001/getListings/${id}`)
            .then(() => {
                setListings(prev => prev.filter(l => l._id !== id));  
            })
            .catch(err => console.error(err));
    };

    return (
        <div className="site-background">
            <div className="site-shape">
                <div className="listings-container">
                    <Navbar />
                    <h1>Your Listings</h1>

                    {listings.length === 0 ? (
                        <p>No listings found.</p>
                    ) : (
                        <div className="listings-grid">
                            {listings.map(listing => (  //maps through listings and displays them
                                <div className="listing-card" key={listing._id}>
                                    <h3>{listing.address}</h3>
                                    <p><strong>Location:</strong> {listing.location}</p>
                                    <h4>Contact:</h4>
                                    <p><strong>Name:</strong> {listing.contact.name}</p>
                                    <p><strong>Email:</strong> {listing.contact.email}</p>
                                    <p><strong>Phone:</strong> {listing.contact.phoneNumber}</p>

                                    <div>
                                        <strong>Pictures:</strong>
                                        {listing.pictures.map((pic, i) => (  //maps through pictures array
                                            <div key={i}>
                                                <img src={pic} alt={`Listing ${i}`} style={{ maxWidth: "100%", marginBottom: "5px" }} />
                                            </div>
                                        ))}
                                    </div>

                                    <button className="btn btn-custom w-100 rounded-3" onClick={() => handleDelete(listing._id)}>
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Listings;
