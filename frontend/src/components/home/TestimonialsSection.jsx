import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Regular Donor',
      content: 'The transparency in this platform is amazing. I can see exactly where my money goes.',
      avatar: '👩',
      color: 'pink',
    },
    {
      name: 'Rahul Verma',
      role: 'Corporate Sponsor',
      content: 'Easy to use platform with excellent reporting features for our CSR initiatives.',
      avatar: '👨',
      color: 'blue',
    },
    {
      name: 'Anita Patel',
      role: 'Campaign Volunteer',
      content: 'Love how the platform separates registration from donation. No pressure on supporters.',
      avatar: '👩‍⚕️',
      color: 'green',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What Donors Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join our community of satisfied donors making a difference
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-full bg-${testimonial.color}-100 flex items-center justify-center text-2xl mr-4`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="text-gray-600 italic mb-4">
                  "{testimonial.content}"
                </div>
                
                <div className="flex text-yellow-400">
                  {'⭐'.repeat(5)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">4.9/5</div>
            <div className="text-gray-600">Platform Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
            <div className="text-gray-600">Donor Retention</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">24h</div>
            <div className="text-gray-600">Support Response</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">100%</div>
            <div className="text-gray-600">Transparent</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;