const Queue = require("../model/Queue");

const SLOT_SIZE = 20;

async function assignQueue(userData) {

    const count = await Queue.countDocuments();

    const queueNumber = count + 1;

    const slotNumber = Math.ceil(queueNumber / SLOT_SIZE);

    const slotTime = calculateSlotTime(slotNumber);

    const user = new Queue({
        ...userData,
        queueNumber,
        slotNumber,
        slotTime
    });

    await user.save();

    return user;
}

function calculateSlotTime(slotNumber) {

    const startHour = 9;
    const minutesPerSlot = 30;

    const totalMinutes = (slotNumber - 1) * minutesPerSlot;

    const hour = startHour + Math.floor(totalMinutes / 60);
    const minute = totalMinutes % 60;

    return `${hour}:${minute === 0 ? "00" : minute}`;
}

module.exports = { assignQueue };