import "dotenv/config";
import nodemailer from "nodemailer";
import forminit from "../config/forminitConfig.js";

import { Mail } from "../models/mailModel.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false,
  auth: {
    user: process.env.GOOGLE_MAIL_ADDRESS,
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});

export const postMail = async (req, res) => {
  const { fullName, email, subject, message } = req.body;

  let emailSent = false;

  try {
    await transporter.sendMail({
      from: { name: "Suraj Yadav", address: process.env.GOOGLE_MAIL_ADDRESS },
      to: process.env.EMAIL_RECIPIENT,
      subject,
      text: `
            Name: ${fullName}
            Email: ${email}

            Message:
            ${message}
            `,
    });

    emailSent = true;
  } catch (error) {
    console.error("Email sending failed:", error);
  }

  try {
    await Mail.create({
      fullName,
      email,
      subject,
      message,
      emailSent,
    });

    return res.status(200).json({
      success: true,
      message: emailSent
        ? "Form submitted & email sent successfully!"
        : "Form submitted but email failed to send.",
    });
  } catch (dbError) {
    console.error("Database error:", dbError);

    return res.status(500).json({
      success: false,
      message: "Failed to save form data",
    });
  }
};

export const testMail = async (req, res) => {
  const { fullName, email, subject, message } = req.body;

  try {
    const { data, redirectUrl, error } = await forminit.submit(
      process.env.FORM_ID,
      {
        blocks: [
          {
            type: "sender",
            properties: {
              email,
              fullName,
            },
          },
          {
            type: "text",
            name: "subject",
            value: subject,
          },
          {
            type: "text",
            name: "message",
            value: message,
          },
        ],
      },
    );

    return res.status(200).json({
      success: true,
      message: "Form submitted successfully!",
    });
  } catch (error) {
    console.error("TestMail controller error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
