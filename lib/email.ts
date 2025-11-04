import nodemailer from 'nodemailer';
import { Appointment } from './db';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: process.env.EMAIL_USER ? {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  } : undefined,
});

export async function sendAppointmentConfirmation(appointment: Appointment) {
  try {
    if (!process.env.EMAIL_USER) {
      console.log('Email not configured. Would send:', {
        to: appointment.clientEmail,
        subject: 'Appointment Confirmation',
        appointment,
      });
      return;
    }

    const date = new Date(appointment.date);
    const formattedDate = date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const formattedTime = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: appointment.clientEmail,
      subject: 'Appointment Confirmation',
      html: `
        <h2>Your Appointment is Confirmed</h2>
        <p>Dear ${appointment.clientName},</p>
        <p>Your therapy appointment has been confirmed with the following details:</p>
        <ul>
          <li><strong>Date:</strong> ${formattedDate}</li>
          <li><strong>Time:</strong> ${formattedTime}</li>
          <li><strong>Duration:</strong> ${appointment.duration} minutes</li>
          <li><strong>Service:</strong> ${appointment.service}</li>
          <li><strong>Amount:</strong> €${appointment.amount.toFixed(2)}</li>
        </ul>
        ${appointment.notes ? `<p><strong>Notes:</strong> ${appointment.notes}</p>` : ''}
        <p>If you need to reschedule or cancel, please contact us as soon as possible.</p>
        <p>Best regards,<br>Your Therapy Team</p>
      `,
    });
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

export async function sendAppointmentReminder(appointment: Appointment) {
  try {
    if (!process.env.EMAIL_USER) {
      console.log('Email not configured. Would send reminder to:', appointment.clientEmail);
      return;
    }

    const date = new Date(appointment.date);
    const formattedDate = date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const formattedTime = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: appointment.clientEmail,
      subject: 'Appointment Reminder',
      html: `
        <h2>Appointment Reminder</h2>
        <p>Dear ${appointment.clientName},</p>
        <p>This is a reminder of your upcoming therapy appointment:</p>
        <ul>
          <li><strong>Date:</strong> ${formattedDate}</li>
          <li><strong>Time:</strong> ${formattedTime}</li>
          <li><strong>Duration:</strong> ${appointment.duration} minutes</li>
        </ul>
        <p>We look forward to seeing you!</p>
        <p>Best regards,<br>Your Therapy Team</p>
      `,
    });
  } catch (error) {
    console.error('Error sending reminder:', error);
  }
}
