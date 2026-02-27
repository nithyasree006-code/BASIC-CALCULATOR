const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let history = []; // temporary memory storage

app.post("/api/save", (req, res) => {
    history.unshift(req.body);
    res.json({ message: "Saved in Server Memory" });
});

app.get("/api/history", (req, res) => {
    res.json(history);
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});