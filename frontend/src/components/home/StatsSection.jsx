import React from 'react';

const StatsSection = () => {
  const stats = [
    { value: '25K+', label: 'Campaigns Supported', icon: '📋', color: 'blue' },
    { value: '$15M+', label: 'Total Donations', icon: '💰', color: 'green' },
    { value: '98%', label: 'Fund Utilization', icon: '📈', color: 'purple' },
    { value: '50K+', label: 'Happy Donors', icon: '😊', color: 'orange' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="relative p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-${stat.color}-100 flex items-center justify-center mb-4`}>
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
              
              {/* Hover effect line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-300 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;