import { createTransport } from "nodemailer";
import { configDotenv } from "dotenv";

configDotenv();
export const transporter = createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// SMTP_HOST = "smtp-relay.brevo.com";
// SMTP_PORT = 587;
// SMTP_USER = "***REMOVED***";
// SMTP_PASS = "***REMOVED***";
// OTP_LENGTH = 6;
