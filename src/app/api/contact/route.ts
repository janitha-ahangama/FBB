import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const { name, email, message } = await req.json();

        if (!name || !email) {
            return NextResponse.json(
                { error: 'Name and email are required' },
                { status: 400 }
            );
        }

        // Configure your SMTP settings in .env.local
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.example.com',
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const mailOptions = {
            from: `"${name}" <${process.env.SMTP_USER}>`, // Sender address
            replyTo: email,
            to: process.env.CONTACT_EMAIL || process.env.SMTP_USER, // Receiver
            subject: `New Waitlist Signup: ${name}`, // Subject line
            text: `Name: ${name}\nEmail: ${email}\nMessage: ${message || 'No message provided'}\nTimestamp: ${new Date().toISOString()}`,
            html: `
        <div style="font-family: monospace; padding: 20px; background-color: #050505; color: #fafafa; border-radius: 10px;">
          <h2 style="color: #d4db57; text-transform: uppercase;">New Waitlist Signup</h2>
          <hr style="border-color: #222;" />
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong><br/> ${message || '<em>No message provided</em>'}</p>
          <p style="color: #888; font-size: 12px; margin-top: 20px;">Timestamp: ${new Date().toISOString()}</p>
        </div>
      `,
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json(
            { message: 'Email sent successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json(
            { error: 'Failed to send email' },
            { status: 500 }
        );
    }
}
