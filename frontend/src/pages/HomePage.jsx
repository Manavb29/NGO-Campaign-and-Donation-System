import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Import components
import StatsSection from '../components/home/StatsSection';
import CampaignsSection from '../components/home/CampaignsSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import HowItWorks from '../components/home/HowItWorks';

const HomePage = () => {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('donate');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-32 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-medium text-gray-700">Transparent & Secure Platform</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-slide-up">
              <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Every Donation
              </span>
              <br />
              <span className="text-gray-900">Creates Lasting Impact</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 animate-slide-up animation-delay-100">
              Join thousands of donors supporting causes that matter. 
              Our platform ensures 100% transparency and data integrity 
              for every campaign.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animation-delay-200">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/register"
                    className="px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl hover:from-primary-600 hover:to-secondary-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Start Making Difference →
                  </Link>
                  <Link
                    to="/campaigns"
                    className="px-8 py-4 text-lg font-medium text-primary-600 bg-white border-2 border-primary-100 rounded-xl hover:border-primary-300 hover:shadow-lg transition-all duration-300"
                  >
                    Explore Campaigns
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/dashboard"
                    className="px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl hover:from-primary-600 hover:to-secondary-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Go to Dashboard →
                  </Link>
                  <Link
                    to="/campaigns"
                    className="px-8 py-4 text-lg font-medium text-primary-600 bg-white border-2 border-primary-100 rounded-xl hover:border-primary-300 hover:shadow-lg transition-all duration-300"
                  >
                    Support More Causes
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-24 h-24 bg-primary-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary-200 rounded-full opacity-20 animate-float animation-delay-1000"></div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Campaign Tabs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Support Our Key Initiatives
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our carefully vetted campaigns that create measurable impact
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {[
                { id: 'education', label: '📚 Education', color: 'blue' },
                { id: 'healthcare', label: '🏥 Healthcare', color: 'green' },
                { id: 'environment', label: '🌱 Environment', color: 'emerald' },
                { id: 'poverty', label: '🤝 Poverty Relief', color: 'orange' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? `bg-${tab.color}-500 text-white shadow-lg`
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="p-8">
                {activeTab === 'education' && (
                  <div className="grid lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Education for All Children
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Providing quality education to underprivileged children across 
                        50+ villages. Your donation helps build schools, provide books, 
                        and train teachers.
                      </p>
                      <div className="space-y-4 mb-8">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                            <span className="text-blue-600">✅</span>
                          </div>
                          <span>25 Schools Built</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                            <span className="text-blue-600">✅</span>
                          </div>
                          <span>10,000+ Children Educated</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                            <span className="text-blue-600">✅</span>
                          </div>
                          <span>100% Verified Impact</span>
                        </div>
                      </div>
                      <Link
                        to="/campaigns/education"
                        className="inline-flex items-center px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
                      >
                        Support This Campaign →
                      </Link>
                    </div>
                    <div className="relative">
                      <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-300 rounded-xl overflow-hidden">
                        {/* Image placeholder */}
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-6xl">📚</span>
                        </div>
                      </div>
                      <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">$250K</div>
                          <div className="text-sm text-gray-600">Raised of $500K goal</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {/* Other tabs content would go here */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Campaigns Showcase */}
      <CampaignsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Join our community of conscious donors and create lasting impact 
            with complete transparency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={isAuthenticated ? "/dashboard" : "/register"}
              className="px-8 py-4 text-lg font-medium text-primary-600 bg-white rounded-xl hover:bg-gray-50 shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              {isAuthenticated ? 'Go to Dashboard' : 'Start Donating Now'}
            </Link>
            <Link
              to="/campaigns"
              className="px-8 py-4 text-lg font-medium text-white border-2 border-white/30 rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
            >
              Browse All Campaigns
            </Link>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-white/80 text-sm">Support Available</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-2xl font-bold text-white">100%</div>
              <div className="text-white/80 text-sm">Fund Utilization</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-2xl font-bold text-white">🔒</div>
              <div className="text-white/80 text-sm">Secure & Encrypted</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-2xl font-bold text-white">⭐ 4.9</div>
              <div className="text-white/80 text-sm">Donor Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;