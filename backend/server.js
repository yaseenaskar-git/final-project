require("dotenv").config();


const express = require("express");
const cors = require("cors");
const supabase = require("./supabaseClient");

const app = express();
const PORT = 5000;

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Test backend
app.get("/api/health", (req, res) => {
    res.json({
        message: "Events At Rio backend is running!"
    });
});

// Retrieve all events from Supabase
app.get("/api/events", async (req, res) => {
    const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("date", { ascending: true });

    if (error) {
        console.error("Supabase error details:", error);
        console.error("Supabase error:", error.message);

        return res.status(500).json({
            error: "Could not retrieve events."
        });
    }

    res.json(data);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});