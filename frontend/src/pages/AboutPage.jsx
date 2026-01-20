import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-teal-500">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              About HopeForAll
            </h1>
            <p className="text-xl text-white/90">
              Transforming lives through transparent, impactful philanthropy
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 text-lg mb-6">
                To create a world where every individual has access to education, healthcare, 
                and opportunities for growth through transparent and efficient charitable giving.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-blue-600">✓</span>
                  </div>
                  <p className="text-gray-700">
                    Connect donors with verified, impactful causes
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-blue-600">✓</span>
                  </div>
                  <p className="text-gray-700">
                    Ensure 100% transparency in fund utilization
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-blue-600">✓</span>
                  </div>
                  <p className="text-gray-700">
                    Provide real-time impact tracking for donors
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 mb-6">
                We envision a future where charitable giving is as easy, transparent, 
                and rewarding as any other financial transaction, creating a sustainable 
                ecosystem of giving that transforms communities worldwide.
              </p>
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                Since 2015 • 50+ Countries • $50M+ Deployed
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Leadership</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Guided by experienced professionals passionate about social impact
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Sarah Johnson',
                role: 'Founder & CEO',
                bio: 'Former UN Development Director with 20+ years in humanitarian work',
                avatar: '👩‍⚕️'
              },
              {
                name: 'Michael Chen',
                role: 'Technology Director',
                bio: 'Built transparent donation systems for multiple NGOs globally',
                avatar: '👨‍💻'
              },
              {
                name: 'Priya Patel',
                role: 'Impact Assessment Lead',
                bio: 'Expert in measuring and reporting social impact metrics',
                avatar: '📊'
              }
            ].map((member, index) => (
              <div key={index} className="card p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-400 to-teal-400 flex items-center justify-center text-3xl text-white mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Principles that guide every decision we make
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: 'Transparency',
                desc: 'Full disclosure of funds allocation and impact metrics',
                icon: '🔍',
                color: 'blue'
              },
              {
                title: 'Integrity',
                desc: 'Ethical operations with zero tolerance for corruption',
                icon: '⚖️',
                color: 'green'
              },
              {
                title: 'Impact',
                desc: 'Measurable, sustainable outcomes for communities',
                icon: '🎯',
                color: 'purple'
              },
              {
                title: 'Innovation',
                desc: 'Leveraging technology for greater social good',
                icon: '💡',
                color: 'orange'
              }
            ].map((value, index) => (
              <div key={index} className="card p-6 text-center">
                <div className={`w-16 h-16 rounded-xl bg-${value.color}-100 flex items-center justify-center text-2xl mx-auto mb-4`}>
                  {value.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;