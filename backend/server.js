const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Set up Nodemailer transporter (User must provide real credentials here for it to actually send)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'princegajera944@gmail.com',
    pass: 'YOUR_APP_PASSWORD_HERE' // Remember to replace this with an actual Google App Password
  }
});
app.use(express.json());

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, message } = req.body;
  console.log('Received contact submission:', { name, email, phone, message });

  const mailOptions = {
    from: email,
    to: 'princegajera944@gmail.com',
    subject: `New Contact Request from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`
  };

  try {
    // Uncomment this line when using a real App Password
    // await transporter.sendMail(mailOptions);
    console.log('Simulated email sent successfully!');
    res.status(200).json({ success: true, message: 'Message received successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, message: 'Failed to send email.' });
  }
});

app.post('/api/subscribe', (req, res) => {
  const { email } = req.body;
  console.log(`New Newsletter Subscription: ${email}`);
  // In a real application, send welcome email via SMTP here
  res.status(200).json({ success: true, message: 'Successfully subscribed to the newsletter!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
