import React, { useState } from 'react';
import { HashRouter } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { ProfileBuilder } from './pages/ProfileBuilder';
import { ResumeGenerator } from './pages/ResumeGenerator';
import { ResumeImprover } from './pages/ResumeImprover';
import { backend } from './services/mockBackend';
import { User, AppRoute } from './types';

function App() {
  // Global State simulating "Server Session"
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.LOGIN);

  const handleLogin = async (email: string) => {
    try {
      const user = await backend.login(email);
      setCurrentUser(user);
      setCurrentRoute(AppRoute.DASHBOARD);
    } catch (error) {
      console.error("Login failed", error);
      alert("Login failed. Please try again.");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentRoute(AppRoute.LOGIN);
  };

  const navigate = (route: AppRoute) => {
    setCurrentRoute(route);
  };

  // Callback to update local state when profile changes in "backend"
  const handleUpdateUser = (newProfileString: string) => {
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        profileString: newProfileString
      });
    }
  };

  const handleSaveResume = (newResume: string) => {
      if (currentUser) {
          setCurrentUser({
              ...currentUser,
              generatedResumes: [...currentUser.generatedResumes, newResume]
          });
      }
  }

  // Simple Router Switch
  const renderContent = () => {
    if (!currentUser) return <Login onLogin={handleLogin} />;

    switch (currentRoute) {
      case AppRoute.DASHBOARD:
        return <Dashboard user={currentUser} onNavigate={navigate} />;
      case AppRoute.PROFILE:
        return <ProfileBuilder user={currentUser} onUpdateUser={handleUpdateUser} onNavigate={navigate} />;
      case AppRoute.GENERATE:
        return <ResumeGenerator user={currentUser} onSaveResume={handleSaveResume} />;
      case AppRoute.IMPROVE:
        return <ResumeImprover />;
      default:
        return <Dashboard user={currentUser} onNavigate={navigate} />;
    }
  };

  const getPageTitle = () => {
      switch (currentRoute) {
          case AppRoute.DASHBOARD: return 'Dashboard';
          case AppRoute.PROFILE: return 'Profile Builder';
          case AppRoute.GENERATE: return 'Resume Generator';
          case AppRoute.IMPROVE: return 'Resume Improver';
          default: return 'AI Resume Booster';
      }
  };

  return (
    <HashRouter>
        {!currentUser ? (
            <Login onLogin={handleLogin} />
        ) : (
            <Layout user={currentUser} onLogout={handleLogout} title={getPageTitle()}>
                {renderContent()}
            </Layout>
        )}
    </HashRouter>
  );
}

export default App;
