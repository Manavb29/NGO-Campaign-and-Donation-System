import React from 'react';
import { Link } from 'react-router-dom';

const CampaignsPage = () => {
  const campaigns = [
    {
      id: 'education',
      title: 'Education for All Children',
      description: 'Providing quality education to underprivileged children',
      icon: '📚',
      color: 'blue',
      raised: 250000,
      goal: 500000,
      donors: 1250,
    },
    {
      id: 'healthcare',
      title: 'Rural Healthcare Initiative',
      description: 'Medical camps and health awareness programs',
      icon: '🏥',
      color: 'green',
      raised: 180000,
      goal: 300000,
      donors: 890,
    },
    {
      id: 'environment',
      title: 'Environmental Protection',
      description: 'Tree plantation and conservation projects',
      icon: '🌱',
      color: 'emerald',
      raised: 120000,
      goal: 250000,
      donors: 640,
    },
    {
      id: 'poverty',
      title: 'Poverty Alleviation Program',
      description: 'Skill development and livelihood support',
      icon: '🤝',
      color: 'orange',
      raised: 95000,
      goal: 200000,
      donors: 520,
    },
    {
      id: 'women',
      title: "Women's Empowerment",
      description: 'Education and entrepreneurship for women',
      icon: '👩‍🎓',
      color: 'pink',
      raised: 150000,
      goal: 300000,
      donors: 720,
    },
    {
      id: 'disaster',
      title: 'Disaster Relief Fund',
      description: 'Emergency response and rehabilitation',
      icon: '🆘',
      color: 'red',
      raised: 320000,
      goal: 500000,
      donors: 2100,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Support Verified Campaigns
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Browse our carefully vetted initiatives creating measurable impact
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white">
                🔒 100% Transparent
              </div>
              <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white">
                📈 Real-time Tracking
              </div>
              <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white">
                ✅ Verified Impact
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campaigns Grid */}
      <section className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign) => {
            const progress = (campaign.raised / campaign.goal) * 100;
            
            return (
              <div key={campaign.id} className="card overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className={`h-2 bg-gradient-to-r from-${campaign.color}-500 to-${campaign.color}-300`}></div>
                
                <div className="p-6">
                  <div className="flex items-start mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-${campaign.color}-100 flex items-center justify-center mr-4`}>
                      <span className="text-2xl">{campaign.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {campaign.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {campaign.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {/* Progress bar */}
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-700">
                          ${campaign.raised.toLocaleString()} raised
                        </span>
                        <span className="text-gray-500">
                          of ${campaign.goal.toLocaleString()}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r from-${campaign.color}-500 to-${campaign.color}-300 rounded-full`}
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="flex justify-between text-sm">
                      <div className="flex items-center">
                        <span className="text-gray-500 mr-1">👥</span>
                        <span className="font-medium">{campaign.donors.toLocaleString()} donors</span>
                      </div>
                      <div className="text-gray-500">
                        {progress.toFixed(1)}% funded
                      </div>
                    </div>
                    
                    {/* Action buttons */}
                    <div className="flex gap-3 pt-4 border-t border-gray-100">
                      <Link
                        to={`/campaigns/${campaign.id}`}
                        className="flex-1 text-center py-2 text-sm font-medium text-primary-600 hover:text-primary-700"
                      >
                        View Details
                      </Link>
                      <Link
                        to={`/campaigns/${campaign.id}/donate`}
                        className="flex-1 text-center py-2 text-sm font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600"
                      >
                        Donate Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default CampaignsPage;