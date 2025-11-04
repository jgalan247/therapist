'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'appointments' | 'blog' | 'settings'>('appointments');
  const [appointments, setAppointments] = useState<any[]>([]);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appointmentsRes, blogRes] = await Promise.all([
        fetch('/api/bookings'),
        fetch('/api/blog'),
      ]);

      if (appointmentsRes.ok) {
        const appointmentsData = await appointmentsRes.json();
        setAppointments(appointmentsData);
      }

      if (blogRes.ok) {
        const blogData = await blogRes.json();
        setBlogPosts(blogData);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (id: string, status: string) => {
    try {
      const response = await fetch(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      console.error('Error updating appointment:', error);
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-6">
          <div className="border-b">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('appointments')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'appointments'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Appointments
                <span className="ml-2 bg-primary-100 text-primary-600 py-1 px-2 rounded-full text-xs">
                  {appointments.length}
                </span>
              </button>
              <button
                onClick={() => setActiveTab('blog')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'blog'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Blog Posts
                <span className="ml-2 bg-primary-100 text-primary-600 py-1 px-2 rounded-full text-xs">
                  {blogPosts.length}
                </span>
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'settings'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Settings
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Appointments Tab */}
            {activeTab === 'appointments' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Appointments</h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Client
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date & Time
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Service
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Payment
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {appointments.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                            No appointments yet
                          </td>
                        </tr>
                      ) : (
                        appointments.map((apt) => (
                          <tr key={apt.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                {apt.clientName}
                              </div>
                              <div className="text-sm text-gray-500">{apt.clientEmail}</div>
                              <div className="text-sm text-gray-500">{apt.clientPhone}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {format(new Date(apt.date), 'MMM d, yyyy')}
                              </div>
                              <div className="text-sm text-gray-500">
                                {format(new Date(apt.date), 'h:mm a')}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-900">{apt.service}</div>
                              <div className="text-sm text-gray-500">{apt.duration} min</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                  apt.status === 'confirmed'
                                    ? 'bg-green-100 text-green-800'
                                    : apt.status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : apt.status === 'cancelled'
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-blue-100 text-blue-800'
                                }`}
                              >
                                {apt.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">€{apt.amount}</div>
                              <span
                                className={`text-xs ${
                                  apt.paymentStatus === 'paid'
                                    ? 'text-green-600'
                                    : 'text-yellow-600'
                                }`}
                              >
                                {apt.paymentStatus}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              <select
                                value={apt.status}
                                onChange={(e) =>
                                  updateAppointmentStatus(apt.id, e.target.value)
                                }
                                className="border border-gray-300 rounded px-2 py-1"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Blog Tab */}
            {activeTab === 'blog' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">Blog Posts</h2>
                  <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
                    New Post
                  </button>
                </div>
                <div className="space-y-4">
                  {blogPosts.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No blog posts yet</p>
                  ) : (
                    blogPosts.map((post) => (
                      <div
                        key={post.id}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-900 mb-1">
                              {post.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">{post.excerpt}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>
                                {format(new Date(post.createdAt), 'MMM d, yyyy')}
                              </span>
                              <span
                                className={`px-2 py-1 rounded ${
                                  post.published
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-gray-100 text-gray-800'
                                }`}
                              >
                                {post.published ? 'Published' : 'Draft'}
                              </span>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-primary-600 hover:text-primary-700 px-3 py-1">
                              Edit
                            </button>
                            <button className="text-red-600 hover:text-red-700 px-3 py-1">
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Settings</h2>
                <div className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-900 mb-2">
                      Payment Integration
                    </h3>
                    <p className="text-blue-800 text-sm mb-3">
                      Configure your SumUp payment settings in the .env file:
                    </p>
                    <ul className="space-y-1 text-blue-800 text-sm">
                      <li>• SUMUP_API_KEY - Your SumUp API key</li>
                      <li>• SUMUP_MERCHANT_CODE - Your merchant code</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-900 mb-2">
                      Email Notifications
                    </h3>
                    <p className="text-blue-800 text-sm mb-3">
                      Configure your email settings in the .env file:
                    </p>
                    <ul className="space-y-1 text-blue-800 text-sm">
                      <li>• EMAIL_HOST - SMTP server host</li>
                      <li>• EMAIL_PORT - SMTP port</li>
                      <li>• EMAIL_USER - Email username</li>
                      <li>• EMAIL_PASSWORD - Email password</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-900 mb-2">Database</h3>
                    <p className="text-blue-800 text-sm">
                      Currently using file-based storage. For production, configure
                      DATABASE_URL in .env to use PostgreSQL or MySQL with Prisma.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
