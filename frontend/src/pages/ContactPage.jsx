import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would be an API call
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      title: 'General Inquiries',
      email: 'info@hopeforall.org',
      phone: '+1 (555) 123-4567',
      icon: '📧',
      color: 'blue'
    },
    {
      title: 'Donor Support',
      email: 'donors@hopeforall.org',
      phone: '+1 (555) 987-6543',
      icon: '💝',
      color: 'green'
    },
    {
      title: 'Media & Press',
      email: 'press@hopeforall.org',
      phone: '+1 (555) 456-7890',
      icon: '📰',
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-500 to-teal-500">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-white/90">
              We're here to help. Reach out with any questions or partnership inquiries.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              
              {submitted ? (
                <div className="card p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-2xl text-green-600 mx-auto mb-4">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card p-6">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="john@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select a subject</option>
                        <option value="donation">Donation Inquiry</option>
                        <option value="partnership">Partnership Opportunity</option>
                        <option value="volunteer">Volunteer Inquiry</option>
                        <option value="technical">Technical Support</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your message here..."
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg font-medium hover:from-blue-600 hover:to-teal-600"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="card p-6">
                    <div className="flex items-start">
                      <div className={`w-12 h-12 rounded-xl bg-${info.color}-100 flex items-center justify-center text-xl mr-4`}>
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                        <p className="text-gray-600 mb-1">
                          <span className="font-medium">Email:</span> {info.email}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-medium">Phone:</span> {info.phone}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Office Location */}
              <div className="card p-6">
                <h3 className="font-bold text-gray-900 mb-4">Headquarters</h3>
                <div className="flex items-start mb-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                    <span className="text-gray-600">🏢</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">HopeForAll Foundation</p>
                    <p className="text-gray-600">123 Social Impact Avenue</p>
                    <p className="text-gray-600">New York, NY 10001, USA</p>
                  </div>
                </div>
                
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📍</div>
                    <p className="text-gray-700 font-medium">Global Headquarters</p>
                  </div>
                </div>
                
                <div className="text-sm text-gray-500">
                  <p className="mb-1">🕒 Mon-Fri: 9:00 AM - 6:00 PM EST</p>
                  <p>📞 Emergency Contact: +1 (555) 911-4567</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Quick answers to common questions
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {[
                {
                  q: 'How transparent is your fund utilization?',
                  a: 'We provide real-time tracking of every donation with detailed reports showing exactly how funds are used. 100% of designated donations go to the specified cause.'
                },
                {
                  q: 'Can I get a tax exemption certificate?',
                  a: 'Yes! We issue 80G certificates for all eligible donations within 15 working days. All donations to HopeForAll are tax-exempt under section 80G of the Income Tax Act.'
                },
                {
                  q: 'How do you ensure campaign authenticity?',
                  a: 'Every campaign undergoes rigorous verification including site visits, beneficiary validation, and impact assessment before being listed on our platform.'
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept all major credit/debit cards, net banking, UPI, PayPal, and bank transfers. All payments are secured with 256-bit SSL encryption.'
                }
              ].map((faq, index) => (
                <div key={index} className="card p-6">
                  <h3 className="font-bold text-gray-900 mb-2">Q: {faq.q}</h3>
                  <p className="text-gray-600">A: {faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;