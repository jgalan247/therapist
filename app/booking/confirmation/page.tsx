'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { format } from 'date-fns';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const appointmentId = searchParams.get('id');
  const [appointment, setAppointment] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (appointmentId) {
      fetchAppointment();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appointmentId]);

  const fetchAppointment = async () => {
    try {
      const response = await fetch(`/api/bookings/${appointmentId}`);
      if (response.ok) {
        const data = await response.json();
        setAppointment(data);
      }
    } catch (error) {
      console.error('Error fetching appointment:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Appointment Not Found</h1>
          <Link href="/booking" className="text-primary-600 hover:underline">
            Book a new appointment
          </Link>
        </div>
      </div>
    );
  }

  const appointmentDate = new Date(appointment.date);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Booking Confirmed!
              </h1>
              <p className="text-gray-600">
                Thank you for booking your therapy session.
              </p>
            </div>

            <div className="border-t border-b py-6 space-y-4">
              <div>
                <h2 className="text-sm font-medium text-gray-600 mb-1">Appointment Details</h2>
                <p className="text-lg font-semibold">{appointment.service}</p>
              </div>

              <div>
                <h2 className="text-sm font-medium text-gray-600 mb-1">Date & Time</h2>
                <p className="text-lg">
                  {format(appointmentDate, 'EEEE, MMMM d, yyyy')}
                </p>
                <p className="text-lg font-semibold">
                  {format(appointmentDate, 'h:mm a')}
                </p>
              </div>

              <div>
                <h2 className="text-sm font-medium text-gray-600 mb-1">Duration</h2>
                <p className="text-lg">{appointment.duration} minutes</p>
              </div>

              <div>
                <h2 className="text-sm font-medium text-gray-600 mb-1">Client Name</h2>
                <p className="text-lg">{appointment.clientName}</p>
              </div>

              <div>
                <h2 className="text-sm font-medium text-gray-600 mb-1">Email</h2>
                <p className="text-lg">{appointment.clientEmail}</p>
              </div>

              <div>
                <h2 className="text-sm font-medium text-gray-600 mb-1">Phone</h2>
                <p className="text-lg">{appointment.clientPhone}</p>
              </div>

              {appointment.notes && (
                <div>
                  <h2 className="text-sm font-medium text-gray-600 mb-1">Notes</h2>
                  <p className="text-lg">{appointment.notes}</p>
                </div>
              )}

              <div className="pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium">Total Paid</span>
                  <span className="text-2xl font-bold text-primary-600">
                    €{appointment.amount.toFixed(2)}
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-sm text-gray-600">Payment Status: </span>
                  <span
                    className={`text-sm font-semibold ${
                      appointment.paymentStatus === 'paid'
                        ? 'text-green-600'
                        : 'text-yellow-600'
                    }`}
                  >
                    {appointment.paymentStatus.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">What&apos;s Next?</h3>
              <ul className="space-y-2 text-blue-800 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>You will receive a confirmation email with all the details</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>A reminder will be sent 24 hours before your appointment</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Please arrive 5-10 minutes early for your first session</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/"
                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
              >
                Return to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  );
}
