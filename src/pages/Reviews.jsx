import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { reviewApplication } from '../services/openai';
import { MessageSquare, Star, Clock, Send, Loader, Lock, CreditCard } from 'lucide-react';

const Reviews = () => {
  const [applicationContent, setApplicationContent] = useState('');
  const [review, setReview] = useState('');
  const [isReviewing, setIsReviewing] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);
  const { createSession } = usePaymentContext();

  const reviewPrice = '$49';

  const handlePurchaseReview = async () => {
    try {
      await createSession(reviewPrice);
      setHasAccess(true);
      alert('Review service unlocked! You can now submit your application for expert feedback.');
    } catch (error) {
      alert('Payment failed. Please try again.');
    }
  };

  const handleSubmitForReview = async () => {
    if (!applicationContent.trim()) {
      alert('Please paste your application content first');
      return;
    }

    setIsReviewing(true);
    try {
      const reviewResult = await reviewApplication(applicationContent);
      setReview(reviewResult);
    } catch (error) {
      alert('Failed to generate review. Please try again.');
    } finally {
      setIsReviewing(false);
    }
  };

  const loadSavedApplication = () => {
    const saved = localStorage.getItem('ycApplication');
    if (saved) {
      const data = JSON.parse(saved);
      const content = Object.entries(data)
        .filter(([key, value]) => value && key !== 'template')
        .map(([key, value]) => `${key.charAt(0).toUpperCase() + key.slice(1)}:\n${value}\n\n`)
        .join('');
      setApplicationContent(content);
    } else {
      alert('No saved application found. Please build your application first.');
    }
  };

  const mockReviews = [
    {
      id: 1,
      reviewer: 'Sarah Chen',
      title: 'Former YC Partner',
      company: 'Sequoia Capital',
      rating: 5,
      review: 'Excellent framework for marketplace applications. The emphasis on network effects really helped structure my thinking.',
      date: '2 days ago'
    },
    {
      id: 2,
      reviewer: 'Michael Rodriguez',
      title: 'YC Alum',
      company: 'TechStars Batch 2022',
      rating: 5,
      review: 'Got into YC after using this review service. The feedback was incredibly detailed and actionable.',
      date: '1 week ago'
    },
    {
      id: 3,
      reviewer: 'Emily Zhang',
      title: 'Startup Advisor',
      company: 'Andreessen Horowitz',
      rating: 4,
      review: 'Great insights on how to position your traction story. The reviewer really understood our B2B SaaS model.',
      date: '2 weeks ago'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Expert Application Reviews
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Get detailed feedback from former YC partners and successful applicants.
          Improve your application with expert insights.
        </p>
      </div>

      {!hasAccess ? (
        /* Paywall Section */
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center mb-8">
          <Lock className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Unlock Expert Reviews
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Get personalized feedback from former YC partners and successful founders.
            Each review includes detailed analysis and specific improvement suggestions.
          </p>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">What you get:</h3>
            <ul className="text-left space-y-2 text-gray-600">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Detailed section-by-section feedback
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Specific suggestions for improvement
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Scoring based on YC criteria
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                AI-powered analysis from expert knowledge
              </li>
            </ul>
          </div>

          <button
            onClick={handlePurchaseReview}
            className="bg-amber-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-600 transition-colors flex items-center mx-auto"
          >
            <CreditCard className="h-5 w-5 mr-2" />
            Get Expert Review for {reviewPrice}
          </button>
        </div>
      ) : (
        /* Review Interface */
        <div className="space-y-8">
          {/* Input Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Submit Your Application for Review
            </h2>
            
            <div className="mb-4">
              <button
                onClick={loadSavedApplication}
                className="btn-outline mb-4"
              >
                Load from Application Builder
              </button>
            </div>

            <textarea
              value={applicationContent}
              onChange={(e) => setApplicationContent(e.target.value)}
              placeholder="Paste your complete YC application content here..."
              rows={12}
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            />

            <div className="mt-4 flex justify-between items-center">
              <span className="text-sm text-gray-500">
                {applicationContent.length} characters
              </span>
              <button
                onClick={handleSubmitForReview}
                disabled={isReviewing || !applicationContent.trim()}
                className="btn-primary flex items-center"
              >
                {isReviewing ? (
                  <>
                    <Loader className="h-4 w-4 mr-2 animate-spin" />
                    Reviewing...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit for Review
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Review Results */}
          {review && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <MessageSquare className="h-5 w-5 mr-2" />
                Expert Review Results
              </h2>
              
              <div className="prose max-w-none">
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">Review Summary</h3>
                  <pre className="whitespace-pre-wrap text-blue-800 text-sm font-mono">
                    {review}
                  </pre>
                </div>
              </div>

              <div className="mt-6 flex space-x-4">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(review);
                    alert('Review copied to clipboard!');
                  }}
                  className="btn-outline"
                >
                  Copy Review
                </button>
                <button
                  onClick={() => {
                    const blob = new Blob([review], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'YC_Application_Review.txt';
                    a.click();
                  }}
                  className="btn-outline"
                >
                  Download Review
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Testimonials */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          What Founders Are Saying
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockReviews.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">{testimonial.date}</span>
              </div>
              
              <p className="text-gray-600 mb-4">"{testimonial.review}"</p>
              
              <div>
                <p className="font-semibold text-gray-900">{testimonial.reviewer}</p>
                <p className="text-sm text-gray-500">{testimonial.title}</p>
                <p className="text-sm text-gray-500">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;