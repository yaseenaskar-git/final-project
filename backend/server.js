require("dotenv").config();

const express = require("express");
const cors = require("cors");
const supabase = require("./supabaseClient");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://events-at-rio-frontend.onrender.com"
    ]
}));

app.use(express.json());


// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================

// Verify department authentication
function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Access denied. Authentication required."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.department = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            error: "Invalid or expired token."
        });
    }
}


// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/api/health", (req, res) => {
    res.json({
        message: "Events At Rio backend is running!"
    });
});


// ==========================================
// DEPARTMENT LOGIN
// ==========================================

app.post("/api/login", async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            error: "Username and password are required."
        });
    }

    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is missing.");

        return res.status(500).json({
            error: "Authentication is not configured."
        });
    }

    try {
        // Find department account
        const { data: department, error } = await supabase
            .from("departments")
            .select("id, name, username, password_hash")
            .eq("username", username)
            .maybeSingle();

        if (error) {
            console.error("Login database error:", error);

            return res.status(500).json({
                error: "Login could not be completed."
            });
        }

        if (!department) {
            return res.status(401).json({
                error: "Invalid username or password."
            });
        }

        // Verify password
        const passwordMatches = await bcrypt.compare(
            password,
            department.password_hash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                error: "Invalid username or password."
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: department.id,
                username: department.username,
                departmentName: department.name
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "8h"
            }
        );

        res.json({
            message: "Login successful.",
            token: token,
            department: {
                id: department.id,
                name: department.name,
                username: department.username
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            error: "An unexpected error occurred."
        });
    }
});


// ==========================================
// GET ALL EVENTS (PUBLIC)
// ==========================================

app.get("/api/events", async (req, res) => {
    const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("date", { ascending: true });

    if (error) {
        console.error("Supabase retrieval error:", error);

        return res.status(500).json({
            error: "Could not retrieve events."
        });
    }

    res.json(data);
});


// ==========================================
// CREATE EVENT (PROTECTED)
// ==========================================

app.post("/api/events", verifyToken, async (req, res) => {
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
        console.error("Supabase creation error:", error);

        return res.status(500).json({
            error: "Could not create event."
        });
    }

    res.status(201).json(data);
});


// ==========================================
// UPDATE EVENT (PROTECTED)
// ==========================================

app.put("/api/events/:id", verifyToken, async (req, res) => {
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
        .maybeSingle();

    if (error) {
        console.error("Supabase update error:", error);

        return res.status(500).json({
            error: "Could not update event."
        });
    }

    if (!data) {
        return res.status(404).json({
            error: "Event not found."
        });
    }

    res.json(data);
});


// ==========================================
// DELETE EVENT (PROTECTED)
// ==========================================

app.delete("/api/events/:id", verifyToken, async (req, res) => {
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


// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});