import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const data = await request.json();
    const { name, email, service, message, formType } = data;

    // Validate inputs
    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
    }

    // Configure Nodemailer transporter using environment variables
    let transporterConfig;
    
    if (process.env.SMTP_API) {
      // Use Resend SMTP if SMTP_API is provided
      transporterConfig = {
        host: 'smtp.resend.com',
        port: 465,
        secure: true,
        auth: {
          user: 'resend',
          pass: process.env.SMTP_API,
        },
      };
    } else {
      // Fallback to standard SMTP
      transporterConfig = {
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: process.env.SMTP_PORT === '465',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      };
    }

    const transporter = nodemailer.createTransport(transporterConfig);

    // Formatted email content
    let emailHtml = `
      <h2>New Contact Form Submission: ${formType === 'lead' ? 'Project Inquiry' : 'General Contact'}</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
    `;

    if (service) {
      emailHtml += `<p><strong>Service Requested:</strong> ${service}</p>`;
    }

    emailHtml += `
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap;">${message}</p>
    `;

    // Mail options
    const mailOptions = {
      from: `"${name}" <${process.env.SMTP_USER}>`, // Send from authenticated user
      replyTo: email,
      to: process.env.CONTACT_EMAIL || 'admin@poisemediaco.com',
      subject: `New Lead: ${name} - ${formType === 'lead' ? 'Project Inquiry' : 'General Question'}`,
      html: emailHtml,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true, message: 'Message sent successfully.' }), { status: 200 });
  } catch (error) {
    console.error('Contact Form Error:', error);
    return new Response(JSON.stringify({ error: 'Failed to send message.' }), { status: 500 });
  }
}
