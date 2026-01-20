import React from 'react';

const ImpactPage = () => {
  const impactStats = [
    { value: '500K+', label: 'Lives Impacted', icon: '👥', color: 'blue' },
    { value: '250+', label: 'Schools Built', icon: '🏫', color: 'green' },
    { value: '1M+', label: 'Trees Planted', icon: '🌳', color: 'emerald' },
    { value: '50K+', label: 'Medical Camps', icon: '🏥', color: 'red' },
  ];

  const successStories = [
    {
      title: 'Village Education Transformation',
      location: 'Rural Maharashtra, India',
      impact: '95% school enrollment increase',
      story: 'Built 5 schools providing quality education to 2000+ children',
      image: '📚'
    },
    {
      title: 'Clean Water Initiative',
      location: 'Sub-Saharan Africa',
      impact: '50 villages with clean water access',
      story: 'Installed water purification systems benefiting 25,000 people',
      image: '💧'
    },
    {
      title: 'Women Entrepreneurship Program',
      location: 'Bangladesh',
      impact: '1000+ women trained',
      story: 'Micro-loan program creating sustainable livelihoods',
      image: '👩‍💼'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-green-500 to-emerald-500">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Measuring Real Impact
            </h1>
            <p className="text-xl text-white/90">
              Every donation creates measurable change. See the difference you're making.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">By The Numbers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Transparent metrics showing real-world impact since 2015
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <div key={index} className="card p-6 text-center hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 rounded-xl bg-${stat.color}-100 flex items-center justify-center text-2xl mx-auto mb-4`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Geographic Impact */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Global Reach</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Making impact across continents
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Where We Work</h3>
                <p className="text-gray-600 mb-6">
                  Our initiatives span 50+ countries across 6 continents, 
                  with focused programs in regions that need it most.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Asia Pacific</span>
                    <span className="font-bold text-blue-600">45%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Africa</span>
                    <span className="font-bold text-green-600">30%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Latin America</span>
                    <span className="font-bold text-purple-600">15%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Other Regions</span>
                    <span className="font-bold text-orange-600">10%</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-blue-50 to-green-50 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🌍</div>
                    <p className="font-bold text-gray-700">50+ Countries</p>
                    <p className="text-gray-600">Active Projects</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real people, real change made possible by donors like you
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="card overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-r from-blue-100 to-green-100 flex items-center justify-center text-6xl">
                  {story.image}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{story.title}</h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium">
                      {story.location}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{story.story}</p>
                  <div className="flex items-center text-green-600 font-medium">
                    <span className="mr-2">📈</span>
                    {story.impact}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Report */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-teal-500">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Transparent Reporting</h2>
            <p className="text-xl text-white/90 mb-8">
              Download our annual impact reports for complete financial transparency
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-50">
                📥 Download 2023 Annual Report
              </button>
              <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-medium hover:bg-white/30">
                📊 View Live Impact Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ImpactPage;