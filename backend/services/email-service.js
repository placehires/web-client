const nodemailer = require("nodemailer");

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
exports.sendEmail = (to, subject, text, html) => {
  return transporter.sendMail({
    from: `Fishmarket <${process.env.CUSTOM_EMAIL}>`,
    to,
    subject,
    text,
    html
  });
};
