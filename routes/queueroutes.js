const express = require("express");
const router = express.Router();

const { assignQueue } = require("../services/queueservices");
const sendEmail = require("../services/emailService");

router.post("/join", async (req, res) => {

  try {

    const user = await assignQueue(req.body);

    const message =
      `QueueLess Alert
Queue Number: ${user.queueNumber}
Slot Time: ${user.slotTime}`;

    // Send email using the saved user's email
    if (user.email) {
      await sendEmail(user.email, "QueueLess Notification", message);
    } else {
      console.log("No email provided, skipping email notification");
    }

    res.json({
      message: "Queue Joined",
      data: user
    });

  } catch (error) {

    res.status(500).json(error);

  }

});

module.exports = router;
