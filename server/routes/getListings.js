const express = require("express");
const router = express.Router();
const Listing = require("../models/Listing");

// GET all listings for a SPECIFIC user (Based on userId query parameter)
router.get("/", async (req, res) => {
    try {
        const userId = req.query.userId; // pass userId as a query param
        if (!userId) return res.status(400).json({ error: "userId query parameter required" });

        const listings = await Listing.find({ userId }); // filter by userId
        res.json(listings);
    } catch (err) {
        console.error("Error fetching listings:", err);
        res.status(500).json({ error: "Server error", details: err });
    }
});

// Get ALL listings (no user filter)
router.get("/all", async (req, res) => {
    try {
        const listings = await Listing.find(); // fetch all listings
        res.json(listings);
    } catch (err) {
        console.error("Error fetching all listings:", err);
        res.status(500).json({ error: "Server error", details: err });
    }
});


// DELETE a listing by ID
router.delete("/:id", async (req, res) => {
    try {
        const listing = await Listing.findByIdAndDelete(req.params.id);
        if (!listing) return res.status(404).json({ error: "Listing not found" });

        res.json({ message: "Listing deleted successfully" });
    } catch (err) {
        console.error("Error deleting listing:", err);
        res.status(500).json({ error: "Server error", details: err });
    }
});

module.exports = router;
