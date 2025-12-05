import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
import { useAuth } from "./AuthContext";

function Navbar() {

    const navigate = useNavigate();
    const { isLoggedIn, setIsLoggedIn, user } = useAuth();


    const handleLogout = () => {  //Changes login state and navigates to home on logout
        localStorage.removeItem("loggedInUser");
        setIsLoggedIn(false);
        navigate("/");
    }

    return (
        <nav className="navbar">
            <ul>
                {isLoggedIn ? (  //Creates ternary condition to show different navbars based on login status
                    // When user is logged in
                    user.type === true ? (  //If user is a seller
                        <>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/listings">Your Listings</Link></li>
                            <li><Link to="/create-listing">Add Listing</Link></li>
                            <li><Link to="/" onClick={handleLogout}>Logout</Link></li>
                        </>) : (
                        <>
                            <>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/" onClick={handleLogout}>Logout</Link></li>
                            </>
                        </>
                    )
                ) : (
                    // When user is not logged in
                    <>
                        <li><Link to="/login">Login/Signup</Link></li>
                    </>
                )}
            </ul>
        </nav >
    );
}

export default Navbar;