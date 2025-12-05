import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../components/AuthContext";
import Navbar from "../components/Navbar.jsx";
import './Pages.css';
import './Listings.css';

function Home() {
    const { user } = useAuth(); // can be used if you want to filter listings by user
    const [listings, setListings] = useState([]);
    const [filter, setFilter] = useState(""); // State for location filter

    useEffect(() => {
        axios.get("http://localhost:3001/getListings/all")  //By using /all endpoint, it fetches all listings in the database
            .then(res => {  //response from backend
                console.log("Listings from backend:", res.data);
                setListings(res.data);
            })
            .catch(err => console.error(err));
    }, []);

    // Filter listings by location
    const filteredListings = listings.filter(listing =>     // Filters listings based on location
        listing.location.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="site-background">
            <div className="site-shape">
                <Navbar />
                <div className="listings-container">
                    <h1>All Listings</h1>

                    {/* Filter input */}
                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Filter by location"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        />
                    </div>

                    {filteredListings.length === 0 ? (   //ternary operator to show message if no listings found
                        <p>No listings found.</p>
                    ) : (
                        <div className="listings-grid">
                            {filteredListings.map(listing => (  //creates a hash map of all listings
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
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Home;
