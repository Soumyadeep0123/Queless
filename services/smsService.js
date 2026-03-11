const https = require("https");

const sendSMS = (phone, message) => {

  const data = new URLSearchParams({
    message: message,
    language: "english",
    route: "q",
    numbers: phone
  }).toString();

  const options = {
    hostname: "www.fast2sms.com",
    path: "/dev/bulkV2",
    method: "POST",
    headers: {
      authorization: process.env.API_KEY,
      "Content-Type": "application/x-www-form-urlencoded",
      "Content-Length": data.length
    }
  };

  const req = https.request(options, (res) => {

    let response = "";

    res.on("data", (chunk) => {
      response += chunk;
    });

    res.on("end", () => {
      console.log("SMS Response:", response);
    });

  });

  req.on("error", (error) => {
    console.error("SMS Error:", error);
  });

  req.write(data);
  req.end();
};

module.exports = sendSMS;