const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userModel = require('./models/User');
const listingModel = require('./models/Listing');
const userRoutes = require("./routes/getUser");
const listingRoutes = require("./routes/getListings");


const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/rEUser")  //Connects to the database named rEUser
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error:", err)); // checks for connection errors


app.post('/register', (req, res) => {  // Endpoint to handle user registration
    const { email } = req.body;

    userModel.findOne({ email: email }) //Searches the database for the email
        .then(existingUser => {
            if (existingUser) {  // If a user with the given email already exists
                return res.status(400).json({ error: 'Email already in use' });
            }

            userModel.create(req.body)  //After checking if email exists, creates new user in the database
                .then(newUser => res.status(201).json(newUser))  //Stores the data of new user in newUser variable
                .catch(err => res.status(500).json({ error: 'Error creating user', details: err })); //Catches any error that occurs while creating new user
        })
        .catch(err => {
            res.status(500).json({ error: 'Server error' });
        });
})

app.post("/login", (req, res) => {  // Endpoint to handle user login
    const { email, password } = req.body; // Extract email and password from request body (frontend)

    userModel.findOne({ email: email })
        .then(user => {
            if (user) {
                if (user.password === password) {
                    res.json({  // If password matches, send success response with user data
                        message: "Login Successful",
                        user: {
                            _id: user._id,
                            email: user.email,
                            name: user.name
                        }
                    });
                } else {
                    res.status(401).json({ error: "Invalid Credentials" }); //Sets error message and send status code 401 (Meaning: Invalid Request)
                }
            } else {
                res.status(400).json({ error: "User not registered" });
            }
        })
});

app.post("/api/listing", async (req, res) => {
    try {
        const { pictures, address, location, contact, userId } = req.body;

        // Create the listing
        const listing = await listingModel.create({
            pictures,
            address,
            location,
            contact,
            userId
        });

        res.status(201).json(listing);
    } catch (err) {
        console.error("Error creating listing:", err);
        res.status(500).json({ error: "Failed to create listing", details: err });
    }
});

app.use("/getUser", userRoutes); //creates route endpoint to get user data
app.use("/getListings", listingRoutes); //creates route endpoint to get listings data

app.listen(3001, () => {
    console.log("Server is running");
})

