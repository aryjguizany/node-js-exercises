// email-sender.js
const nodemailer = require("nodemailer");

async function sendTestEmail() {
  // Create a test account
  let testAccount = await nodemailer.createTestAccount();

  // Create transporter using the test account
  let transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  // Email options
  let mailOptions = {
    from: '"Node Tester" <test@example.com>',
    to: "recipient@example.com",
    subject: "Hello from Node.js",
    text: "This is a test message from Node.js",
  };

  let info = await transporter.sendMail(mailOptions);
  console.log("Preview URL:", nodemailer.getTestMessageUrl(info));
}

sendTestEmail();
