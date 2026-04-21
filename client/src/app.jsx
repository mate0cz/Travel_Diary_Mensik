import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [trips, setTrips] = useState([]);
    const [filter, setFilter] = useState("");
    const [form, setForm] = useState({
        title: "",
        description: "",
        date: ""
    });

    // načtení dat
    useEffect(() => {
        fetch("http://localhost:5000/api/trips")
            .then(res => res.json())
            .then(data => setTrips(data));
    }, []);

    // přidání
    const handleSubmit = (e) => {
        e.preventDefault();

        fetch("http://localhost:5000/api/trips", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        })
            .then(res => res.json())
            .then(newTrip => setTrips([...trips, newTrip]));
    };

    // mazání
    const deleteTrip = (id) => {
        fetch(`http://localhost:5000/api/trips/${id}`, {
            method: "DELETE"
        }).then(() => setTrips(trips.filter(t => t.id !== id)));
    };

    // filtr
    const filteredTrips = trips.filter(t =>
        t.title.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="container">
            <h1>Cestovní deník</h1>

            <form onSubmit={handleSubmit} className="form">
                <input
                    placeholder="Název výletu"
                    onChange={e => setForm({ ...form, title: e.target.value })}
                />
                <input
                    placeholder="Popis"
                    onChange={e => setForm({ ...form, description: e.target.value })}
                />
                <input
                    type="date"
                    onChange={e => setForm({ ...form, date: e.target.value })}
                />
                <button>Přidat</button>
            </form>

            <input
                className="filter"
                placeholder="Filtrovat"
                onChange={e => setFilter(e.target.value)}
            />

            <ul>
                {filteredTrips.map(trip => (
                    <li key={trip.id}>
                        <strong>{trip.title}</strong>
                        <p>{trip.description}</p>
                        <small>{trip.date}</small>
                        <button onClick={() => deleteTrip(trip.id)} className="delete-button">Smazat</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;