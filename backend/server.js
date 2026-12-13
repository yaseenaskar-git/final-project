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

// Create a new event
app.post("/api/events", async (req, res) => {
    const { name, category, date, time, location } = req.body;

    if (!name || !category || !date || !time || !location) {
        return res.status(400).json({
            error: "All event fields are required."
        });
    }

    const { data, error } = await supabase
        .from("events")
        .insert([
            {
                name,
                category,
                date,
                time,
                location
            }
        ])
        .select()
        .single();

    if (error) {
        console.error("Supabase error:", error);

        return res.status(500).json({
            error: "Could not create event."
        });
    }

    res.status(201).json(data);
});

// Update an existing event
app.put("/api/events/:id", async (req, res) => {
    const eventId = Number(req.params.id);

    const { name, category, date, time, location } = req.body;

    if (!Number.isInteger(eventId) || eventId <= 0) {
        return res.status(400).json({
            error: "Invalid event ID."
        });
    }

    if (!name || !category || !date || !time || !location) {
        return res.status(400).json({
            error: "All event fields are required."
        });
    }

    const { data, error } = await supabase
        .from("events")
        .update({
            name,
            category,
            date,
            time,
            location
        })
        .eq("id", eventId)
        .select()
        .single();

    if (error) {
        console.error("Supabase update error:", error);

        return res.status(500).json({
            error: "Could not update event."
        });
    }

    res.json(data);
});

// Delete an existing event
app.delete("/api/events/:id", async (req, res) => {
    const eventId = Number(req.params.id);

    if (!Number.isInteger(eventId) || eventId <= 0) {
        return res.status(400).json({
            error: "Invalid event ID."
        });
    }

    const { data, error } = await supabase
        .from("events")
        .delete()
        .eq("id", eventId)
        .select()
        .maybeSingle();

    if (error) {
        console.error("Supabase delete error:", error);

        return res.status(500).json({
            error: "Could not delete event."
        });
    }

    if (!data) {
        return res.status(404).json({
            error: "Event not found."
        });
    }

    res.json({
        message: "Event deleted successfully.",
        deletedEvent: data
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});