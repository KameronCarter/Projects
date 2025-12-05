import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Pages.css';
import { useAuth } from "../components/AuthContext";

//Dr. Sahu Github: pratapsahu1980
function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");  //this is user to store error messages and display to user
    const navigate = useNavigate();
    const { setIsLoggedIn, setUser, user } = useAuth();  //using this context to set login state and user info

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("http://localhost:3001/login", { email, password })
            .then(result => {
                console.log(result);

                if (result.data.message !== "Login Successful") return;

                const userId = result.data.user._id; //stores userId from response for later use

                // Fetch full user data (with `agree`)
                return axios.get(`http://localhost:3001/getUser/${userId}`)  //users stored userId to check if the user is a seller or buyer
                    .then(res => {
                        const agree = res.data.agree; //stores agree value from user data

                        // Save user + type
                        setUser({
                            _id: userId,
                            email: result.data.user.email,
                            name: result.data.user.name,
                            type: agree //true for seller, false for buyer
                        });

                        setIsLoggedIn(true);

                        // Route based on agree (if seller, goes to their listings, else home)
                        if (agree === true) {
                            navigate("/listings");
                        } else {
                            navigate("/");
                        }
                    });
            })
            .catch(err => {
                if (err.response?.data?.error) {
                    setError(err.response.data.error);
                } else {
                    setError("An unexpected error occurred.");
                }
            });
    };


    return (
        <div className="d-flex justify-content-center align-items-center bg-secondary vh-100"> {/* Centers the login form vertically and horizontally using bootstrap */}
            <div className="bg-white p-3 rounded w-25">
                <h2 style={{ textAlign: "center" }}>Login</h2>

                {error && (
                    <div className="alert alert-danger text-center py-1">
                        {error}
                    </div>
                )}


                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="email">
                            <strong>Email</strong>
                        </label>
                        <input
                            type="email"
                            placeholder="Enter Email"
                            autoComplete="off"
                            name="email"
                            className="form-control rounded-0"
                            onChange={(e) => setEmail(e.target.value)}  //Assigns value in input field to setEmail variable
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email">
                            <strong>Password</strong>
                        </label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            autoComplete="off"
                            name="password"
                            className="form-control rounded-0"
                            onChange={(e) => setPassword(e.target.value)}  //Assigns value in input field to setPassword variable
                        />
                    </div>
                    <button type="submit" className="btn btn-custom w-100 rounded-3">
                        Login
                    </button>
                </form>

                <p className="text-center fs-6 m-2">
                    Don't have an account?
                </p>
                <Link to="/register" className="btn btn-custom w-100 rounded-3">Sign Up</Link>
            </div>
        </div>
    )
}

export default Login;

