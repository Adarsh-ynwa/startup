/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';

export default function App() {
  const [page, setPage] = useState<'landing' | 'login' | 'app'>('landing');
  const [userType, setUserType] = useState<'investor' | 'startup' | null>(null);
  const [animationClass, setAnimationClass] = useState('page-enter-active');

  const navigate = (targetPage: 'landing' | 'login' | 'app', newUserType: 'investor' | 'startup' | null) => {
    setAnimationClass('page-exit-active');
    setTimeout(() => {
        setPage(targetPage);
        setUserType(newUserType);
        setAnimationClass('page-enter-active');
    }, 300);
  };

  const handleLogin = () => navigate('app', userType);
  const handleLogout = () => navigate('landing', null);
  const handleSelectUser = (type: 'investor' | 'startup') => navigate('login', type);
  const handleBack = () => navigate('landing', null);

  const renderPage = () => {
    if (page === 'landing') {
      return <LandingPage onSelectUser={handleSelectUser} />;
    }
    if (page === 'login' && userType) {
      return <LoginPage userType={userType} onLogin={handleLogin} onBack={handleBack} />;
    }
    if (page === 'app' && userType) {
      return <DashboardPage userType={userType} onLogout={handleLogout} />;
    }
    return <LandingPage onSelectUser={handleSelectUser} />;
  }
  
  return (
      <div className={`page-transition-container ${animationClass}`}>
          {renderPage()}
      </div>
  );
}