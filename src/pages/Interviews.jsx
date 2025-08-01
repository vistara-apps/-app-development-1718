import React, { useState } from 'react';
import { generateInterviewQuestions } from '../services/openai';
import { Users, Plus, Play, Clock, CheckCircle, Loader, Calendar } from 'lucide-react';

const Interviews = () => {
  const [businessIdea, setBusinessIdea] = useState('');
  const [questions, setQuestions] = useState([]);
  const [interviews, setInterviews] = useState([
    {
      id: 1,
      customerName: 'Sarah Johnson',
      date: '2024-01-15',
      status: 'completed',
      notes: 'Great insights about pain points with current solutions...',
      insights: 'Confirmed our hypothesis about pricing sensitivity'
    }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [newInterview, setNewInterview] = useState({
    customerName: '',
    email: '',
    date: '',
    notes: '',
    insights: ''
  });

  const generateQuestions = async () => {
    if (!businessIdea.trim()) {
      alert('Please describe your business idea first');
      return;
    }

    setIsGenerating(true);
    try {
      const generatedQuestions = await generateInterviewQuestions(businessIdea);
      // Parse the generated questions (assuming they come as a numbered list)
      const questionList = generatedQuestions
        .split('\n')
        .filter(line => line.trim() && (line.match(/\d+\./) || line.includes('?')))
        .map(line => line.replace(/^\d+\.\s*/, '').trim());
      
      setQuestions(questionList);
    } catch (error) {
      alert('Failed to generate questions. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const addInterview = () => {
    if (!newInterview.customerName || !newInterview.date) {
      alert('Please fill in customer name and date');
      return;
    }

    const interview = {
      id: interviews.length + 1,
      ...newInterview,
      status: 'scheduled'
    };

    setInterviews([...interviews, interview]);
    setNewInterview({
      customerName: '',
      email: '',
      date: '',
      notes: '',
      insights: ''
    });
  };

  const updateInterviewStatus = (id, status) => {
    setInterviews(interviews.map(interview => 
      interview.id === id ? { ...interview, status } : interview
    ));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'in_progress':
        return <Play className="h-5 w-5 text-blue-500" />;
      case 'scheduled':
        return <Clock className="h-5 w-5 text-yellow-500" />;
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
      case 'scheduled':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Customer Interview Guide
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Validate your business idea and strengthen your YC application with structured customer interviews.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Question Generator */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Generate Interview Questions
            </h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe Your Business Idea
              </label>
              <textarea
                value={businessIdea}
                onChange={(e) => setBusinessIdea(e.target.value)}
                placeholder="e.g., A mobile app that helps restaurants reduce food waste by connecting them with local charities..."
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={generateQuestions}
              disabled={isGenerating}
              className="btn-primary w-full flex items-center justify-center"
            >
              {isGenerating ? (
                <>
                  <Loader className="h-4 w-4 mr-2 animate-spin" />
                  Generating Questions...
                </>
              ) : (
                <>
                  <Users className="h-4 w-4 mr-2" />
                  Generate Questions
                </>
              )}
            </button>
          </div>

          {/* Generated Questions */}
          {questions.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Interview Questions
              </h3>
              
              <div className="space-y-3">
                {questions.map((question, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </span>
                    <p className="text-gray-700">{question}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  const questionsText = questions.map((q, i) => `${i + 1}. ${q}`).join('\n');
                  navigator.clipboard.writeText(questionsText);
                  alert('Questions copied to clipboard!');
                }}
                className="btn-outline w-full mt-4"
              >
                Copy Questions
              </button>
            </div>
          )}
        </div>

        {/* Interview Management */}
        <div className="space-y-6">
          {/* Schedule New Interview */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Schedule New Interview
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={newInterview.customerName}
                  onChange={(e) => setNewInterview({...newInterview, customerName: e.target.value})}
                  placeholder="e.g., John Smith"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={newInterview.email}
                  onChange={(e) => setNewInterview({...newInterview, email: e.target.value})}
                  placeholder="john@example.com"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Interview Date
                </label>
                <input
                  type="date"
                  value={newInterview.date}
                  onChange={(e) => setNewInterview({...newInterview, date: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <button
                onClick={addInterview}
                className="btn-primary w-full flex items-center justify-center"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Interview
              </button>
            </div>
          </div>

          {/* Interview List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Your Interviews
              </h2>
              <span className="text-sm text-gray-500">
                {interviews.length} total
              </span>
            </div>

            {interviews.length > 0 ? (
              <div className="space-y-4">
                {interviews.map((interview) => (
                  <div key={interview.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Users className="h-5 w-5 text-gray-400" />
                        <h3 className="font-medium text-gray-900">
                          {interview.customerName}
                        </h3>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(interview.status)}
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(interview.status)}`}>
                          {interview.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2">
                      <Clock className="h-4 w-4 inline mr-1" />
                      {new Date(interview.date).toLocaleDateString()}
                    </p>

                    {interview.notes && (
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Notes:</strong> {interview.notes}
                      </p>
                    )}

                    {interview.insights && (
                      <p className="text-sm text-gray-600 mb-3">
                        <strong>Insights:</strong> {interview.insights}
                      </p>
                    )}

                    <div className="flex space-x-2">
                      {interview.status === 'scheduled' && (
                        <button
                          onClick={() => updateInterviewStatus(interview.id, 'in_progress')}
                          className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200"
                        >
                          Start Interview
                        </button>
                      )}
                      {interview.status === 'in_progress' && (
                        <button
                          onClick={() => updateInterviewStatus(interview.id, 'completed')}
                          className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full hover:bg-green-200"
                        >
                          Mark Complete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No interviews scheduled yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interview Tips */}
      <div className="mt-12 bg-blue-50 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-blue-900 mb-4">
          Interview Tips for Success
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-medium text-blue-900 mb-2">Before the Interview</h3>
            <ul className="space-y-1 text-blue-800">
              <li>• Research your interviewee's background</li>
              <li>• Prepare open-ended questions</li>
              <li>• Set up a comfortable environment</li>
              <li>• Plan for 30-45 minutes</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-blue-900 mb-2">During the Interview</h3>
            <ul className="space-y-1 text-blue-800">
              <li>• Listen more than you speak</li>
              <li>• Ask "why" and "how" follow-up questions</li>
              <li>• Take detailed notes</li>
              <li>• Avoid leading questions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Interviews;