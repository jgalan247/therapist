import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { sumup } from '@/lib/sumup';
import { sendAppointmentConfirmation } from '@/lib/email';

export async function GET() {
  try {
    const appointments = db.getAppointments();
    return NextResponse.json(appointments);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch appointments' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      clientName,
      clientEmail,
      clientPhone,
      date,
      service,
      duration,
      amount,
      notes,
    } = body;

    // Validate required fields
    if (!clientName || !clientEmail || !clientPhone || !date || !service || !duration || !amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if the time slot is available
    const existingAppointments = db.getAppointments();
    const requestedDate = new Date(date);
    const isSlotTaken = existingAppointments.some(apt => {
      const aptDate = new Date(apt.date);
      const timeDiff = Math.abs(aptDate.getTime() - requestedDate.getTime());
      return timeDiff < 60 * 60 * 1000 && apt.status !== 'cancelled'; // Within 1 hour
    });

    if (isSlotTaken) {
      return NextResponse.json(
        { error: 'This time slot is no longer available' },
        { status: 400 }
      );
    }

    // Create the appointment
    const appointment = db.createAppointment({
      clientName,
      clientEmail,
      clientPhone,
      date: requestedDate.toISOString(),
      service,
      duration,
      amount,
      notes: notes || '',
      status: 'pending',
      paymentStatus: 'pending',
    });

    // Create payment checkout
    const checkout = await sumup.createCheckout({
      amount,
      currency: 'EUR',
      description: `Therapy Session - ${service}`,
      reference: appointment.id,
      returnUrl: `${process.env.NEXT_PUBLIC_APP_URL}/booking/confirmation?id=${appointment.id}`,
    });

    if (checkout) {
      // Update appointment with payment ID
      db.updateAppointment(appointment.id, {
        paymentId: checkout.checkoutId,
      });

      return NextResponse.json({
        success: true,
        appointment,
        paymentUrl: checkout.checkoutUrl,
      });
    } else {
      // If payment creation fails, still allow booking (for demo purposes)
      // In production, you might want to handle this differently
      await sendAppointmentConfirmation(appointment);

      return NextResponse.json({
        success: true,
        appointment,
        message: 'Booking created. Payment will be processed separately.',
      });
    }
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}
