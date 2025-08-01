import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock user data for demonstration
  useEffect(() => {
    const mockUser = {
      id: 1,
      name: 'John Doe',
      email: 'john@startup.com',
      application_status: 'in_progress'
    };
    setUser(mockUser);

    const mockApplications = [
      {
        id: 1,
        name: 'AI-Powered Education Platform',
        status: 'draft',
        submission_date: null,
        feedback: null,
        score: null
      }
    ];
    setApplications(mockApplications);
  }, []);

  const createApplication = (applicationData) => {
    const newApplication = {
      id: applications.length + 1,
      ...applicationData,
      status: 'draft',
      submission_date: null,
      feedback: null,
      score: null
    };
    setApplications([...applications, newApplication]);
    return newApplication;
  };

  const updateApplication = (id, updates) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, ...updates } : app
    ));
  };

  const login = async (email, password) => {
    setIsLoading(true);
    // Mock login logic
    setTimeout(() => {
      setUser({
        id: 1,
        name: 'John Doe',
        email,
        application_status: 'in_progress'
      });
      setIsLoading(false);
    }, 1000);
  };

  const logout = () => {
    setUser(null);
    setApplications([]);
  };

  const value = {
    user,
    applications,
    isLoading,
    login,
    logout,
    createApplication,
    updateApplication
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};