const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let messages = [];

app.get("/", (req, res) => {
    res.send("FoodieHub Server is Running!");
});

app.get("/messages", (req, res) => {
    res.json(messages);
});

app.post("/messages", (req, res) => {
    const message = {
        id: Date.now(),
        text: req.body.text,
        sender: req.body.sender,
        date: new Date().toLocaleString()
    };

    messages.push(message);
    res.json({ success: true, message });
});

app.listen(process.env.PORT || 3000, () => {
    console.log("FoodieHub server running");
});
