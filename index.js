const express = require("express");
const path = require("path");
const axios = require("axios");

const app = express();
const PORT = 3001;

// Configuration
#### CONFIG GOES HERE ####

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

app.post("/api/send-otp", async (req, res) => {
  const { otp } = req.body;
  console.log(`\n🔹 Received request to send OTP: ${otp}`);

  if (!otp) {
    return res.status(400).json({ error: "OTPs are required." });
  }

  // LOGGING: Request details
  console.log(` Sending to: ${EMS_API_URL}`);
  console.log(` Target User: ${TARGET_USER}`);
  console.log(
    ` Payload:`,
    JSON.stringify(
      {
        title: "Your Verification Code",
        body: `Your OTP is: ${otp}`,
        target_type: "segment",
        target_filter: { user_id: TARGET_USER },
        data: { type: "otp", code: otp },
      },
      null,
      2,
    ),
  );

  try {
    const response = await axios.post(
      EMS_API_URL,
      {
        title: "Your Verification Code",
        body: `Your OTP is: ${otp}`,
        target_type: "segment",
        target_filter: { user_id: TARGET_USER },
        data: {
          type: "otp",
          code: otp,
          timestamp: new Date().toISOString(),
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
      },
    );

    console.log(" Success! Status:", response.status);
    console.log(" Response Data:", JSON.stringify(response.data, null, 2));
    res.json(response.data);
  } catch (error) {
    console.error(" Failed to send OTP");
    if (error.response) {
      console.error(" Status:", error.response.status);
      console.error(
        " Response Data:",
        JSON.stringify(error.response.data, null, 2),
      );
      res.status(error.response.status).json(error.response.data);
    } else {
      console.error(" Error Message:", error.message);
      res.status(500).json({ error: error.message });
    }
  }
});

app.listen(PORT, () => {
  console.log(`\n Ghost OTP Web Interface Running!`);
  console.log(`Open: http://localhost:${PORT}`);
  console.log(`-----------------------------------`);
});
