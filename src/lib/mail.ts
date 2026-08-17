import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendOTPEmail(
  email: string,
  otp: string
) {
  await transporter.sendMail({
    from: `"Email Verification" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your Email Verification OTP",

    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Email Verification</h2>

        <p>Your verification OTP is:</p>

        <h1 style="letter-spacing: 8px;">
          ${otp}
        </h1>

        <p>This OTP will expire in <b>5 minutes</b>.</p>

        <p>If you did not create an account, please ignore this email.</p>
      </div>
    `,
  });
}