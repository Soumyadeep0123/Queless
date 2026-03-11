const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const morgan = require("morgan");

const queueRoutes = require("./routes/queueroutes");
const Queue = require("./model/Queue");

const app = express();
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set view engine to EJS
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api/queue", queueRoutes);

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/success", (req, res) => {
    res.render("success", {
        queueNumber: req.query.queueNumber,
        slotTime: req.query.slotTime,
        name: req.query.name
    });
});

// Get current queue count
app.get("/api/queue/count", async (req, res) => {
    try {
        const count = await Queue.countDocuments();
        res.json({ count });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = 5000;


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
