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
  try {
    const { fullName, email, subject, message } = req.body;

    await transporter.sendMail({
      from: { name: "Suraj Yadav", address: process.env.GOOGLE_MAIL_ADDRESS },
      to: process.env.EMAIL_RECIPIENT,
      subject,
      text: message,
    });

    const newMail = await Mail.create({
      fullName,
      email,
      subject,
      message,
    });

    return res.status(200).json({
      success: true,
      message: "Form submitted & email sent successfully!",
    });
  } catch (error) {
    console.error("PostMail controller error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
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
