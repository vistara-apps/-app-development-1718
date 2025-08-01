import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Rocket, Code, Users, TrendingUp, Lock, CreditCard, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const MVP = () => {
  const [hasAccess, setHasAccess] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('basic');
  const [mvpIdea, setMvpIdea] = useState('');
  const [projectStatus, setProjectStatus] = useState('planning');
  const { createSession } = usePaymentContext();

  const plans = [
    {
      id: 'basic',
      name: 'Basic MVP',
      price: '$299',
      duration: '2 weeks',
      description: 'Perfect for simple web applications and landing pages',
      features: [
        'Landing page design',
        'Basic user authentication',
        'Simple database setup',
        'Mobile responsive design',
        'Analytics integration',
        'Basic SEO optimization'
      ]
    },
    {
      id: 'standard',
      name: 'Standard MVP',
      price: '$599',
      duration: '4 weeks',
      description: 'Ideal for feature-rich applications with user management',
      features: [
        'All Basic features',
        'User dashboard',
        'Payment integration',
        'API development',
        'Admin panel',
        'Email notifications',
        'Third-party integrations',
        'Testing & QA'
      ]
    },
    {
      id: 'premium',
      name: 'Premium MVP',
      price: '$999',
      duration: '6 weeks',
      description: 'Complete solution for complex platforms and marketplaces',
      features: [
        'All Standard features',
        'Advanced user roles',
        'Real-time features',
        'Advanced analytics',
        'Custom integrations',
        'Performance optimization',
        'Security audit',
        '1 month post-launch support'
      ]
    }
  ];

  const mockMVPs = [
    {
      id: 1,
      name: 'FoodShare Connect',
      type: 'Marketplace',
      status: 'completed',
      launchDate: '2024-01-10',
      metrics: {
        users: 450,
        transactions: 89,
        revenue: '$2,340'
      }
    },
    {
      id: 2,
      name: 'StudyBuddy AI',
      type: 'SaaS Platform',
      status: 'in_progress',
      launchDate: '2024-02-01',
      metrics: {
        users: 120,
        transactions: 15,
        revenue: '$450'
      }
    }
  ];

  const handlePurchaseMVP = async (plan) => {
    try {
      await createSession(plan.price);
      setHasAccess(true);
      setSelectedPlan(plan.id);
      alert(`${plan.name} service purchased successfully! Our team will contact you within 24 hours.`);
    } catch (error) {
      alert('Payment failed. Please try again.');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'in_progress':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'planning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'planning':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Concierge MVP Development
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Get hands-on assistance to build and launch a minimal viable product for your YC application.
          Our expert development team will bring your idea to life.
        </p>
      </div>

      {!hasAccess ? (
        /* Service Plans */
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Choose Your MVP Plan
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-lg shadow-sm border-2 p-6 ${
                  plan.id === 'standard' 
                    ? 'border-primary-500 ring-2 ring-primary-200' 
                    : 'border-gray-200'
                }`}
              >
                {plan.id === 'standard' && (
                  <div className="text-center mb-4">
                    <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-primary-600 mb-1">{plan.price}</div>
                  <div className="text-sm text-gray-500">{plan.duration} delivery</div>
                  <p className="text-gray-600 mt-3">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePurchaseMVP(plan)}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    plan.id === 'standard'
                      ? 'bg-primary-500 text-white hover:bg-primary-600'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started with {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Project Management Interface */
        <div className="space-y-8">
          {/* Current Project */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Your MVP Project
            </h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe Your MVP Idea
              </label>
              <textarea
                value={mvpIdea}
                onChange={(e) => setMvpIdea(e.target.value)}
                placeholder="Describe your MVP idea in detail. Include target users, core features, and success metrics..."
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-900 mb-2">Selected Plan</h3>
                <p className="text-primary-600 font-semibold">
                  {plans.find(p => p.id === selectedPlan)?.name}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-900 mb-2">Status</h3>
                <div className="flex items-center">
                  {getStatusIcon(projectStatus)}
                  <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(projectStatus)}`}>
                    {projectStatus.replace('_', ' ')}
                  </span>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-900 mb-2">Timeline</h3>
                <p className="text-gray-600">
                  {plans.find(p => p.id === selectedPlan)?.duration}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-medium text-gray-900 mb-3">Project Timeline</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Requirements Gathering</span>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Design & Architecture</span>
                  <Clock className="h-4 w-4 text-blue-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Development</span>
                  <div className="h-4 w-4 bg-gray-200 rounded-full"></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Testing & Deployment</span>
                  <div className="h-4 w-4 bg-gray-200 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Stories */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Successful MVPs We've Built
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockMVPs.map((mvp) => (
            <div key={mvp.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Rocket className="h-6 w-6 text-primary-500" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{mvp.name}</h3>
                    <p className="text-sm text-gray-600">{mvp.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(mvp.status)}
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(mvp.status)}`}>
                    {mvp.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600">
                  Launched: {new Date(mvp.launchDate).toLocaleDateString()}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Users className="h-4 w-4 text-gray-400 mr-1" />
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{mvp.metrics.users}</p>
                  <p className="text-xs text-gray-500">Users</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <TrendingUp className="h-4 w-4 text-gray-400 mr-1" />
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{mvp.metrics.transactions}</p>
                  <p className="text-xs text-gray-500">Orders</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <CreditCard className="h-4 w-4 text-gray-400 mr-1" />
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{mvp.metrics.revenue}</p>
                  <p className="text-xs text-gray-500">Revenue</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process Overview */}
      <div className="mt-12 bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Our MVP Development Process
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              step: '1',
              title: 'Discovery',
              description: 'We understand your vision, target users, and core features'
            },
            {
              step: '2',
              title: 'Design',
              description: 'Create wireframes and user interface designs'
            },
            {
              step: '3',
              title: 'Develop',
              description: 'Build your MVP with modern technologies'
            },
            {
              step: '4',
              title: 'Deploy',
              description: 'Launch your product and provide ongoing support'
            }
          ].map((phase, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                {phase.step}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{phase.title}</h3>
              <p className="text-gray-600 text-sm">{phase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MVP;