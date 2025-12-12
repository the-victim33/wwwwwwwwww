const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_KEY);

async function sendUserEmail(data) {
  try {
    const toEmail = process.env.TO_EMAIL || "jendmyer@gmail.com";
    const fromEmail = process.env.FROM_EMAIL || "User System <onboarding@resend.dev>";

    await resend.emails.send({
      from: fromEmail, // verified sender domain or override via FROM_EMAIL
      to: toEmail,
      subject: "New User Registration Submitted",
      html: `
        <h2>New User Registration</h2>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Password:</strong> ${data.password}</p>
      `,
    });

    console.log(`Email sent successfully to ${toEmail}!`);
  } catch (error) {
    console.error("Email sending failed:", error);
  }
}

module.exports = sendUserEmail;