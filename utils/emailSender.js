const { Resend } = require("resend");

async function sendUserEmail(data) {
  const key = process.env.RESEND_KEY;
  const to = process.env.SEND_TO;

  if (!key) {
    throw new Error("Environment variable RESEND_KEY is not set.");
  }

  if (!to) {
    throw new Error("Environment variable SEND_TO is not set.");
  }

  const resend = new Resend(key);

  try {
    await resend.emails.send({
      from: "User System <onboarding@resend.dev>", // required approved domain
      to,
      subject: "New User Registration Submitted",
      html: `
        <h2>New User Registration</h2>
        <p><strong>Email:</strong> ${data.email}</p>
      `,
    });

    console.log("Email sent successfully!");
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
}

module.exports = sendUserEmail;
