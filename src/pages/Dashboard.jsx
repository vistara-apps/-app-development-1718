import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { Plus, FileText, MessageSquare, Users, Rocket, Clock, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { user, applications } = useUser();

  const quickActions = [
    {
      title: 'Start New Application',
      description: 'Create a new YC application from scratch',
      icon: <Plus className="h-6 w-6" />,
      link: '/templates',
      color: 'bg-primary-500 hover:bg-primary-600'
    },
    {
      title: 'Use Template',
      description: 'Start with a proven application template',
      icon: <FileText className="h-6 w-6" />,
      link: '/templates',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Get Review',
      description: 'Get expert feedback on your application',
      icon: <MessageSquare className="h-6 w-6" />,
      link: '/reviews',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Customer Interviews',
      description: 'Schedule and conduct customer interviews',
      icon: <Users className="h-6 w-6" />,
      link: '/interviews',
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'draft':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'review':
        return <MessageSquare className="h-5 w-5 text-blue-500" />;
      case 'submitted':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'review':
        return 'bg-blue-100 text-blue-800';
      case 'submitted':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.name || 'Founder'}!
        </h1>
        <p className="mt-2 text-gray-600">
          Let's build your winning YC application. Here's your progress overview.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.link}
              className={`${action.color} text-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 group`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">{action.title}</h3>
                  <p className="mt-1 text-sm opacity-90">{action.description}</p>
                </div>
                <div className="group-hover:scale-110 transition-transform duration-200">
                  {action.icon}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Applications Overview */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Your Applications</h2>
          <Link to="/builder" className="btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            New Application
          </Link>
        </div>

        {applications.length > 0 ? (
          <div className="bg-white shadow-sm rounded-lg border border-gray-200">
            <div className="divide-y divide-gray-200">
              {applications.map((app) => (
                <div key={app.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Rocket className="h-6 w-6 text-primary-500" />
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{app.name}</h3>
                        <p className="text-sm text-gray-500">
                          Created: {new Date().toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(app.status)}
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(app.status)}`}>
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                      </div>
                      <Link
                        to="/builder"
                        className="btn-outline text-sm"
                      >
                        Continue Building
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <Rocket className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
            <p className="text-gray-500 mb-6">Start your first YC application to get into the world's top accelerator.</p>
            <Link to="/templates" className="btn-primary">
              Start Your First Application
            </Link>
          </div>
        )}
      </div>

      {/* Progress Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500">Applications Started</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{applications.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500">Templates Used</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">1</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500">Reviews Received</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;