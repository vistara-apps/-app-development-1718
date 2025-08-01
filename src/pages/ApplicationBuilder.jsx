import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { generateApplicationContent } from '../services/openai';
import { Save, Sparkles, Download, Send, Loader } from 'lucide-react';

const ApplicationBuilder = () => {
  const location = useLocation();
  const template = location.state?.template;
  
  const [applicationData, setApplicationData] = useState({
    companyName: '',
    description: '',
    problem: '',
    solution: '',
    market: '',
    traction: '',
    team: '',
    businessModel: '',
    competition: '',
    funding: ''
  });
  
  const [currentSection, setCurrentSection] = useState('companyName');
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedStatus, setSavedStatus] = useState('');

  const sections = [
    { key: 'companyName', label: 'Company Name', placeholder: 'Enter your company name' },
    { key: 'description', label: 'Company Description', placeholder: 'What does your company do in one sentence?' },
    { key: 'problem', label: 'Problem', placeholder: 'What problem are you solving?' },
    { key: 'solution', label: 'Solution', placeholder: 'How do you solve this problem?' },
    { key: 'market', label: 'Market Size', placeholder: 'How big is the market opportunity?' },
    { key: 'traction', label: 'Traction', placeholder: 'What progress have you made?' },
    { key: 'team', label: 'Team', placeholder: 'Who is on your team and what are their qualifications?' },
    { key: 'businessModel', label: 'Business Model', placeholder: 'How do you make money?' },
    { key: 'competition', label: 'Competition', placeholder: 'Who are your competitors?' },
    { key: 'funding', label: 'Funding', placeholder: 'How much money do you need and what will you use it for?' }
  ];

  useEffect(() => {
    if (template) {
      // Pre-fill some sections based on template
      setApplicationData(prev => ({
        ...prev,
        template: template.name
      }));
    }
  }, [template]);

  const handleInputChange = (key, value) => {
    setApplicationData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const generateContent = async (section) => {
    if (!applicationData.companyName || !applicationData.description) {
      alert('Please fill in your company name and description first');
      return;
    }

    setIsGenerating(true);
    try {
      const prompt = `Company: ${applicationData.companyName}
Description: ${applicationData.description}
Please write a compelling ${section} section for a Y Combinator application.`;

      const content = await generateApplicationContent(prompt, section);
      handleInputChange(section, content);
    } catch (error) {
      alert('Failed to generate content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const saveApplication = () => {
    // Save to localStorage for now
    localStorage.setItem('ycApplication', JSON.stringify(applicationData));
    setSavedStatus('Saved successfully!');
    setTimeout(() => setSavedStatus(''), 2000);
  };

  const exportApplication = () => {
    const content = sections.map(section => 
      `${section.label}:\n${applicationData[section.key] || 'Not completed'}\n\n`
    ).join('');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${applicationData.companyName || 'YC'}_Application.txt`;
    a.click();
  };

  const currentSectionData = sections.find(s => s.key === currentSection);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Application Sections</h2>
            <nav className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.key}
                  onClick={() => setCurrentSection(section.key)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                    currentSection === section.key
                      ? 'bg-primary-100 text-primary-700'
                      : applicationData[section.key]
                      ? 'bg-green-50 text-green-700'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{section.label}</span>
                    {applicationData[section.key] && (
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                    )}
                  </div>
                </button>
              ))}
            </nav>

            {/* Template Info */}
            {template && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="text-sm font-medium text-blue-900">Using Template:</h3>
                <p className="text-sm text-blue-700 mt-1">{template.name}</p>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">
                  YC Application Builder
                </h1>
                <div className="flex space-x-3">
                  <button
                    onClick={saveApplication}
                    className="btn-outline flex items-center"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </button>
                  <button
                    onClick={exportApplication}
                    className="btn-outline flex items-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </button>
                </div>
              </div>
              {savedStatus && (
                <p className="text-sm text-green-600 mt-2">{savedStatus}</p>
              )}
            </div>

            <div className="p-6">
              {currentSectionData && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-900">
                      {currentSectionData.label}
                    </h2>
                    <button
                      onClick={() => generateContent(currentSection)}
                      disabled={isGenerating}
                      className="btn-primary flex items-center"
                    >
                      {isGenerating ? (
                        <Loader className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4 mr-2" />
                      )}
                      {isGenerating ? 'Generating...' : 'AI Assist'}
                    </button>
                  </div>

                  <textarea
                    value={applicationData[currentSection] || ''}
                    onChange={(e) => handleInputChange(currentSection, e.target.value)}
                    placeholder={currentSectionData.placeholder}
                    rows={12}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  />

                  <div className="mt-4 flex justify-between">
                    <div className="text-sm text-gray-500">
                      {applicationData[currentSection]?.length || 0} characters
                    </div>
                    <div className="space-x-3">
                      <button
                        onClick={() => {
                          const currentIndex = sections.findIndex(s => s.key === currentSection);
                          if (currentIndex > 0) {
                            setCurrentSection(sections[currentIndex - 1].key);
                          }
                        }}
                        disabled={sections.findIndex(s => s.key === currentSection) === 0}
                        className="btn-outline"
                      >
                        Previous
                      </button>
                      <button
                        onClick={() => {
                          const currentIndex = sections.findIndex(s => s.key === currentSection);
                          if (currentIndex < sections.length - 1) {
                            setCurrentSection(sections[currentIndex + 1].key);
                          }
                        }}
                        disabled={sections.findIndex(s => s.key === currentSection) === sections.length - 1}
                        className="btn-primary"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Progress */}
          <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-900">Application Progress</span>
              <span className="text-sm text-gray-600">
                {sections.filter(s => applicationData[s.key]).length} of {sections.length} completed
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${(sections.filter(s => applicationData[s.key]).length / sections.length) * 100}%`
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationBuilder;