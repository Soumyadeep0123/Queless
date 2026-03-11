const mongoose = require("mongoose");

const QueueSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email: String,
    officeType: String,
    queueNumber: Number,
    slotNumber: Number,
    slotTime: String,
    served: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model("Queue", QueueSchema);
