import React from 'react';
import { Link } from 'react-router-dom';

const CampaignsSection = () => {
  const campaigns = [
    {
      id: 'education',
      title: 'Education for All',
      description: 'Building schools and providing educational resources',
      icon: '📚',
      color: 'blue',
      progress: 65,
    },
    {
      id: 'healthcare',
      title: 'Healthcare Access',
      description: 'Medical camps and health awareness programs',
      icon: '🏥',
      color: 'green',
      progress: 45,
    },
    {
      id: 'environment',
      title: 'Environmental Protection',
      description: 'Tree plantation and conservation initiatives',
      icon: '🌱',
      color: 'emerald',
      progress: 80,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Featured Campaigns
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of donors supporting these impactful initiatives
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="card hover:shadow-xl transition-shadow duration-300">
              <div className={`h-2 bg-gradient-to-r from-${campaign.color}-500 to-${campaign.color}-300 rounded-t-2xl`}></div>
              
              <div className="p-6">
                <div className={`w-14 h-14 rounded-xl bg-${campaign.color}-100 flex items-center justify-center mb-4`}>
                  <span className="text-2xl">{campaign.icon}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {campaign.title}
                </h3>
                
                <p className="text-gray-600 mb-6">
                  {campaign.description}
                </p>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">Progress</span>
                    <span className="text-gray-500">{campaign.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r from-${campaign.color}-500 to-${campaign.color}-300 rounded-full`}
                      style={{ width: `${campaign.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <Link
                  to={`/campaigns/${campaign.id}`}
                  className="block w-full text-center py-3 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/campaigns"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg hover:from-primary-600 hover:to-secondary-600 font-medium"
          >
            View All Campaigns →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CampaignsSection;