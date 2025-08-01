import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { FileText, Star, Users, Clock, Lock, Check } from 'lucide-react';

const Templates = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [paidTemplates, setPaidTemplates] = useState(new Set());
  const { createSession } = usePaymentContext();

  const templates = [
    {
      id: 1,
      name: 'SaaS Startup Template',
      description: 'Perfect for software-as-a-service businesses targeting enterprise or SMB markets',
      sections: ['Company Description', 'Problem & Solution', 'Market Size', 'Business Model', 'Traction', 'Team'],
      recommended_content: 'Focus on metrics, customer acquisition, and scalability',
      rating: 4.9,
      users: 234,
      time: '30 min',
      isPremium: false,
      preview: 'Ideal for B2B software companies with subscription models...'
    },
    {
      id: 2,
      name: 'Marketplace Template',
      description: 'Designed for two-sided marketplaces connecting buyers and sellers',
      sections: ['Platform Overview', 'Network Effects', 'Supply & Demand', 'Monetization', 'Growth Strategy', 'Competition'],
      recommended_content: 'Emphasize network effects and marketplace dynamics',
      rating: 4.8,
      users: 156,
      time: '35 min',
      isPremium: true,
      price: '$29',
      preview: 'Perfect for platforms that connect two or more user groups...'
    },
    {
      id: 3,
      name: 'Consumer App Template',
      description: 'Built for mobile and web applications targeting consumers',
      sections: ['User Experience', 'Market Opportunity', 'User Acquisition', 'Monetization', 'Product Roadmap', 'Team'],
      recommended_content: 'Highlight user growth and engagement metrics',
      rating: 4.7,
      users: 189,
      time: '25 min',
      isPremium: true,
      price: '$24',
      preview: 'Great for B2C mobile apps with focus on user engagement...'
    },
    {
      id: 4,
      name: 'Hardware/IoT Template',
      description: 'Specifically crafted for hardware and Internet of Things startups',
      sections: ['Technology Overview', 'Manufacturing', 'Market Analysis', 'Distribution', 'IP Strategy', 'Funding Needs'],
      recommended_content: 'Address manufacturing challenges and capital requirements',
      rating: 4.6,
      users: 87,
      time: '40 min',
      isPremium: true,
      price: '$34',
      preview: 'Designed for physical products and IoT devices...'
    }
  ];

  const handlePurchaseTemplate = async (template) => {
    try {
      await createSession(template.price);
      setPaidTemplates(prev => new Set([...prev, template.id]));
      alert('Template purchased successfully!');
    } catch (error) {
      alert('Payment failed. Please try again.');
    }
  };

  const canAccessTemplate = (template) => {
    return !template.isPremium || paidTemplates.has(template.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          YC Application Templates
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Start with proven templates used by successful YC applicants. 
          Each template is tailored to specific business models and industries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`bg-white rounded-lg shadow-sm border-2 transition-all duration-200 ${
              selectedTemplate?.id === template.id
                ? 'border-primary-500 shadow-lg'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="p-6">
              {/* Template Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <FileText className="h-8 w-8 text-primary-500" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                      {template.name}
                      {template.isPremium && (
                        <Lock className="h-4 w-4 ml-2 text-amber-500" />
                      )}
                    </h3>
                    <p className="text-sm text-gray-600">{template.description}</p>
                  </div>
                </div>
                {template.isPremium && !paidTemplates.has(template.id) && (
                  <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2 py-1 rounded-full">
                    {template.price}
                  </span>
                )}
              </div>

              {/* Template Stats */}
              <div className="flex items-center space-x-6 mb-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                  {template.rating}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {template.users} users
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {template.time}
                </div>
              </div>

              {/* Template Preview */}
              <p className="text-gray-600 mb-4">{template.preview}</p>

              {/* Template Sections */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Included Sections:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {template.sections.map((section, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <Check className="h-3 w-3 text-green-500 mr-2" />
                      {section}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setSelectedTemplate(template)}
                  className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    selectedTemplate?.id === template.id
                      ? 'bg-primary-100 text-primary-700 border border-primary-300'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  View Details
                </button>
                
                {canAccessTemplate(template) ? (
                  <Link
                    to="/builder"
                    state={{ template }}
                    className="flex-1 btn-primary text-center"
                  >
                    Use Template
                  </Link>
                ) : (
                  <button
                    onClick={() => handlePurchaseTemplate(template)}
                    className="flex-1 bg-amber-500 text-white px-4 py-2 text-sm font-medium rounded-md hover:bg-amber-600 transition-colors"
                  >
                    Purchase {template.price}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Template Details Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedTemplate.name}
                </h3>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <p className="text-gray-600 mb-6">{selectedTemplate.description}</p>
              
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">Recommended Content Strategy:</h4>
                <p className="text-gray-600">{selectedTemplate.recommended_content}</p>
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">All Sections Included:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedTemplate.sections.map((section, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-gray-700">{section}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {canAccessTemplate(selectedTemplate) ? (
                <Link
                  to="/builder"
                  state={{ template: selectedTemplate }}
                  className="w-full btn-primary text-center block"
                >
                  Start Building with This Template
                </Link>
              ) : (
                <button
                  onClick={() => handlePurchaseTemplate(selectedTemplate)}
                  className="w-full bg-amber-500 text-white px-6 py-3 font-medium rounded-md hover:bg-amber-600 transition-colors"
                >
                  Purchase Template for {selectedTemplate.price}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Templates;