const nodemailer = require("nodemailer");

const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",

      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Appointment App" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Mail sent to ${to}`);
  } catch (error) {
    console.error("Error sending email:", error.message);
    throw new Error("Failed to send email");
  }
};

const sendOtpEmail = async (email, otp) => {
  const html = `
    <h2>Appointment App - Email Verification</h2>
    <p>Your OTP is:</p>
    <h1>${otp}</h1>
    <p>This OTP will expire in 10 minutes.</p>
  `;
  return sendEmail({
    to: email,
    subject: "Appointment App - Verify Your Email",
    text: `Your OTP is: ${otp}`,
    html,
  });
};

module.exports = { sendEmail, sendOtpEmail };
