import React from 'react';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Register Account',
      description: 'Create your secure account in minutes',
      icon: '👤',
      color: 'blue',
    },
    {
      number: '02',
      title: 'Choose Campaign',
      description: 'Browse verified campaigns with transparent goals',
      icon: '🎯',
      color: 'green',
    },
    {
      number: '03',
      title: 'Register Interest',
      description: 'Your data is saved immediately, no pressure to donate',
      icon: '💾',
      color: 'purple',
    },
    {
      number: '04',
      title: 'Make Donation',
      description: 'Transparent payment tracking with instant receipts',
      icon: '💳',
      color: 'orange',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            How Our Platform Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We've designed a transparent, donor-friendly process that puts you in control
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-green-500 via-purple-500 to-orange-500"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-${step.color}-500 to-${step.color}-300 flex items-center justify-center text-white text-3xl mb-6 relative z-10 shadow-lg`}>
                <span>{step.icon}</span>
              </div>
              
              <div className="relative">
                <div className={`text-sm font-medium text-${step.color}-600 mb-2`}>
                  STEP {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Access Card */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-100 rounded-2xl p-8">
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center">
                  <span className="text-2xl text-white">🚀</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Try Our Demo Platform
                </h3>
                <p className="text-gray-600 mb-4">
                  Experience the complete donor journey with our interactive demo. 
                  Test registration, campaign selection, and payment simulation.
                </p>
              </div>
              <div className="flex-shrink-0">
                <Link
                  to="/login"
                  className="px-6 py-3 bg-white border-2 border-primary-200 text-primary-600 rounded-lg font-medium hover:border-primary-300 hover:shadow-sm transition-all"
                >
                  Launch Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;