import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "in-v3.mailjet.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMPT_API_KEY,
    pass: process.env.SMPT_SECRET_KEY
  }
});

transporter.verify((err) => {
  if (err) console.error(err);
  else console.log("Mailjet connection established");
});

// sends an email given email, subject, and text/html
export const sendEmail = (to: string, subject: string, text: string, html: string) =>
  transporter.sendMail({
    from: `Matchii <${process.env.CUSTOM_EMAIL}>`,
    to,
    subject,
    text,
    html
  });
