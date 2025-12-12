// Test script to verify emailSender uses env variables correctly
require("dotenv").config();

const sendUserEmail = require("./utils/emailSender");

async function runTest() {
  console.log("=== Email Sender Test ===");
  console.log(`TO_EMAIL env var: ${process.env.TO_EMAIL || "NOT SET (will use fallback)"}`);
  console.log(`FROM_EMAIL env var: ${process.env.FROM_EMAIL || "NOT SET (will use fallback)"}`);
  console.log(`RESEND_KEY env var: ${process.env.RESEND_KEY ? "SET" : "NOT SET"}`);
  console.log("");

  const testData = {
    email: "testuser@example.com",
    password: "testpass123"
  };

  console.log("Sending test email with data:", testData);
  await sendUserEmail(testData);
}

runTest();
