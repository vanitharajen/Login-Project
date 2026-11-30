
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mock user credentials
const user = {
    email: "vanitharajen@gmail.com",
    password: "welcome123"
};

// Login API
app.post("/api/login", (req, res) => {

    const { email, password } = req.body;

    if (email === user.email && password === user.password) {

        res.status(200).json({
            success: true,
            message: "Login successful!"
        });

    } else {

        res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });

    }

});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
