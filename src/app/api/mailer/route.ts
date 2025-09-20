import { type NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';

const emailSchema = z.object({
  name: z.string().min(1, { message: "Name is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  date: z.string().min(1, { message: "Date is required." }),
});

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = emailSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ error: validation.error.flatten().fieldErrors }, { status: 400 });
    }
    
    const { name, email, date } = validation.data;
    const formattedDate = new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const businessMailOptions = {
      from: `"Aamro The Luxe Salon" <${process.env.EMAIL_USER}>`,
      to: process.env.BUSINESS_EMAIL,
      subject: 'New Appointment Booking',
      html: `
        <h2>New Appointment Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Requested Date:</strong> ${formattedDate}</p>
      `,
    };

    const userMailOptions = {
      from: `"Aamro The Luxe Salon" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'We\'ve Received Your Appointment Request!',
      html: `
        <h2>Appointment Request Received!</h2>
        <p>Hi ${name},</p>
        <p>Thank you for your appointment request for <strong>${formattedDate}</strong>. We will review it and get back to you shortly.</p>
        <p>We look forward to seeing you!</p>
        <br/>
        <p>Thanks,</p>
        <p>The Team</p>
      `,
    };

    await Promise.all([
      transporter.sendMail(businessMailOptions),
      transporter.sendMail(userMailOptions)
    ]);

    return NextResponse.json({ message: 'Emails sent successfully!' }, { status: 200 });

  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json({ error: 'Failed to send email. Please try again later.' }, { status: 500 });
  }
}