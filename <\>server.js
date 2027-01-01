
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("🌌 AURORA AI Backend is running!");
});

app.post("/chat", (req, res) => {
    const question = req.body.question;

    if (!question) {
        return res.status(400).json({
            error: "Question is required"
        });
    }

    res.json({
        reply: "Aurora received your question: " + question
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Aurora AI server running on port " + PORT);
});
