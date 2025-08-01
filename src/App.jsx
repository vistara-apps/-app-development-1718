import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import Header from './components/Header';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import ApplicationBuilder from './pages/ApplicationBuilder';
import Templates from './pages/Templates';
import Reviews from './pages/Reviews';
import Interviews from './pages/Interviews';
import MVP from './pages/MVP';

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/templates" element={<Templates />} />
              <Route path="/builder" element={<ApplicationBuilder />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/interviews" element={<Interviews />} />
              <Route path="/mvp" element={<MVP />} />
            </Routes>
          </main>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;