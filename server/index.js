// Import knihoven
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// "Databáze" (zatím jen pole)
let trips = [
    { id: 1, title: "Praha", description: "Výlet do Prahy", date: "2024-05-01" },
    { id: 2, title: "Brno", description: "Návštěva Brna", date: "2024-06-10" }
];

// GET - všechny záznamy
app.get("/api/trips", (req, res) => {
    res.json(trips);
});

// GET podle ID
app.get("/api/trips/:id", (req, res) => {
    const trip = trips.find(t => t.id === parseInt(req.params.id));
    res.json(trip);
});

// POST - přidání
app.post("/api/trips", (req, res) => {
    const newTrip = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description,
        date: req.body.date
    };

    trips.push(newTrip);
    res.json(newTrip);
});

// PUT - úprava
app.put("/api/trips/:id", (req, res) => {
    const index = trips.findIndex(t => t.id === parseInt(req.params.id));

    if (index !== -1) {
        trips[index] = { ...trips[index], ...req.body };
        res.json(trips[index]);
    } else {
        res.status(404).json({ message: "Nenalezeno" });
    }
});

// DELETE - smazání
app.delete("/api/trips/:id", (req, res) => {
    trips = trips.filter(t => t.id !== parseInt(req.params.id));
    res.json({ message: "Smazáno" });
});

// spuštění serveru
app.listen(5000, () => {
    console.log("Server běží na http://localhost:5000");
});
