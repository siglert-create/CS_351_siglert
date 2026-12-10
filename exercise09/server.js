const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

let guests=[{id: 1, name: "Alice", favFood:["Pizza", "Ice Cream"]}, {id: 2, name: "Bob", favFood:["Burger", "Fries"]}];

app.use(express.static(path.join(__dirname, "public"),{
    extensions: ['html']
}));

app.get("/hello", (req, res) => {
    res.send("Hello from Express!");
});
app.get("/api/guests", (req, res) => {
    res.json(guests);
});
app.get("/api/guests/:id", (req, res) => {
        const id =Number(req.params.id);
        const guest = guests.find(g => g.id === id);
        if (!guest) {
            res.status(404).json({ error: "Guest not found" });
        } else {
            res.json(guest);
        }
});

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});