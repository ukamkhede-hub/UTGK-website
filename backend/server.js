const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Supabase Database Connection
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_PUBLISHABLE_KEY
);

// Home API
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "UTGK Electrical Contractors Backend is Running!"
    });
});

// Database Connection Test
app.get("/api/db-test", async (req, res) => {
    try {
        const { error } = await supabase
            .from("enquiries")
            .select("id")
            .limit(1);

        if (error) throw error;

        res.json({
            success: true,
            message: "Supabase Database Connected Successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Customer Enquiry API
app.post("/api/enquiries", async (req, res) => {
    try {
        const {
            customer_name,
            phone,
            email,
            service,
            city,
            message
        } = req.body;

        if (!customer_name || !phone) {
            return res.status(400).json({
                success: false,
                message: "Customer name and phone are required."
            });
        }

        const { data, error } = await supabase
            .from("enquiries")
            .insert([{
                customer_name,
                phone,
                email,
                service,
                city,
                message
            }])
            .select();

        if (error) throw error;

        res.status(201).json({
            success: true,
            message: "Your enquiry has been submitted successfully!",
            data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Server Start
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`UTGK Backend running on port ${PORT}`);
});