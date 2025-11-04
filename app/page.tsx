import Link from 'next/link';
import { db } from '@/lib/db';

export default function Home() {
  // Initialize default settings if not exist
  let settings = db.getSettings();
  if (!settings) {
    settings = db.updateSettings({
      therapistName: 'Dr. Sarah Johnson',
      therapistTitle: 'Licensed Clinical Psychologist',
      therapistBio: 'With over 15 years of experience, I specialize in helping individuals navigate through anxiety, depression, relationship issues, and life transitions. My approach combines evidence-based techniques with compassionate, personalized care.',
      phone: '+1 (555) 123-4567',
      email: 'contact@therapy.com',
      sessionDuration: 60,
      sessionPrice: 120,
      currency: 'EUR',
      bookingAdvanceHours: 24,
    });
  }

  const services = [
    {
      title: 'Individual Therapy',
      description: 'One-on-one sessions focused on your personal growth and mental health.',
      duration: '60 minutes',
      price: settings.sessionPrice,
    },
    {
      title: 'Couples Therapy',
      description: 'Strengthen your relationship and improve communication with your partner.',
      duration: '90 minutes',
      price: settings.sessionPrice * 1.5,
    },
    {
      title: 'Family Therapy',
      description: 'Address family dynamics and improve relationships within your family unit.',
      duration: '90 minutes',
      price: settings.sessionPrice * 1.5,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              {settings.therapistName}
            </h1>
            <p className="text-2xl mb-4">{settings.therapistTitle}</p>
            <p className="text-xl mb-8 text-primary-100">
              {settings.therapistBio}
            </p>
            <Link
              href="/booking"
              className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Services Offered</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
                <h3 className="text-2xl font-bold mb-4 text-primary-600">
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-4">{service.description}</p>
                <div className="border-t pt-4">
                  <p className="text-gray-600">Duration: {service.duration}</p>
                  <p className="text-2xl font-bold text-primary-600 mt-2">
                    €{service.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Licensed & Experienced</h3>
              <p className="text-gray-600">Over 15 years of clinical experience</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Confidential</h3>
              <p className="text-gray-600">Your privacy is our priority</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Flexible Scheduling</h3>
              <p className="text-gray-600">Easy online booking system</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Compassionate Care</h3>
              <p className="text-gray-600">Personalized, empathetic approach</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Taking the first step towards better mental health is courageous.
            Let&apos;s work together to help you achieve your goals.
          </p>
          <Link
            href="/booking"
            className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition"
          >
            Schedule Your First Session
          </Link>
        </div>
      </section>
    </div>
  );
}
