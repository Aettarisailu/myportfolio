import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Allow CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'Missing required parameters.' });
  }

  // Read environment variables
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    console.warn("EMAIL_USER or EMAIL_PASS environment variables are not set. Returning demo success status.");
    return res.status(200).json({
      success: true,
      message: 'Demo submission accepted. To receive actual emails, configure EMAIL_USER and EMAIL_PASS environment variables in Vercel settings.'
    });
  }

  try {
    // Transporter configuration (e.g. Gmail, Outlook, Hostinger, SMTP)
    const transporter = nodemailer.createTransport({
      service: 'gmail', // Google App password setup by default
      auth: {
        user: emailUser,
        pass: emailPass
      }
    });

    const mailOptions = {
      from: `"${name}" <${emailUser}>`, // Must match verified sender on Gmail SMTP
      replyTo: email,
      to: 'nanisaiofficial5@gmail.com',
      subject: `Portfolio Contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #6366F1; border-bottom: 2px solid #6366F1; padding-bottom: 10px;">New Message from Portfolio</h2>
          <p><strong>From:</strong> ${name} (&lt;${email}&gt;)</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; margin-top: 15px; border-left: 4px solid #6366F1;">
            <p style="white-space: pre-wrap; margin: 0;">${message}</p>
          </div>
          <hr style="border: 0; border-top: 1px solid #eee; margin-top: 25px;" />
          <p style="font-size: 11px; color: #888; text-align: center;">Aettari Sailu Portfolio Automated Form</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Message successfully sent!' });
  } catch (error) {
    console.error('Mail dispatch error:', error);
    return res.status(500).json({ success: false, message: 'Transporter failed to send. Check SMTP details.', error: error.message });
  }
}
