import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { ArrowRight, CheckCircle, Clock, Star, Users } from 'lucide-react';

const Home = () => {
  const { user } = useUser();

  const features = [
    {
      icon: <Clock className="h-8 w-8 text-primary-500" />,
      title: 'Application Templates',
      description: 'Pre-built sections and recommendations for a complete YC application',
      benefit: 'Save hours by starting with a proven template'
    },
    {
      icon: <Star className="h-8 w-8 text-primary-500" />,
      title: 'Expert Review',
      description: 'Detailed feedback from former YC partners and successful applicants',
      benefit: 'Get expert feedback to improve your chances'
    },
    {
      icon: <Users className="h-8 w-8 text-primary-500" />,
      title: 'Customer Interviews',
      description: 'Guided interviews to uncover and articulate customer pain points',
      benefit: 'Validate your idea with customer insights'
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-primary-500" />,
      title: 'Concierge MVP',
      description: 'Hands-on assistance to build and launch a minimal viable product',
      benefit: 'Launch a working product to showcase your idea'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative pt-16 pb-32 sm:pt-24 sm:pb-40">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Build Your Winning
                <span className="text-primary-500"> YC Application</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
                The fastest way to create a complete YC application with expert guidance.
                Get into Y Combinator with our AI-powered tools and proven templates.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                {user ? (
                  <Link to="/dashboard" className="btn-primary">
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                ) : (
                  <Link to="/dashboard" className="btn-primary">
                    Start Your Application
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                )}
                <Link to="/templates" className="btn-outline">
                  View Templates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features section */}
      <div className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything You Need to Get Into YC
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Our comprehensive toolkit helps you build a winning application in under an hour
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {feature.description}
                </p>
                <p className="mt-3 text-sm font-medium text-primary-600">
                  {feature.benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA section */}
      <div className="bg-primary-500">
        <div className="px-6 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Build Your YC Application?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
              Join hundreds of founders who have used our platform to create successful YC applications.
              Start building yours today.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link to="/dashboard" className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary-600 shadow-sm hover:bg-gray-50">
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;