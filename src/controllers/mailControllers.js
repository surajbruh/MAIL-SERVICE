import { Mail } from "../models/mailModel.js";

export const postMail = async (req, res) => {
  try {
    const { fullName, email, subject, message } = req.body;

    const newMail = await Mail.create({
      fullName,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Mail created successfully",
      mail: newMail,
    });
  } catch (error) {
    console.error("PostMail controller error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
