/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import { StartupDashboard } from '../components/StartupDashboard';
import { InvestorDashboard } from '../components/InvestorDashboard';
import { DiscoverPage } from '../components/dashboard/DiscoverPage';
import { PortfolioPage } from '../components/dashboard/PortfolioPage';
import { MessagesPage } from '../components/dashboard/MessagesPage';
import { SettingsPage } from '../components/dashboard/SettingsPage';

type Page = 'dashboard' | 'discover' | 'portfolio' | 'messages' | 'settings';

const Icons = {
  dashboard: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 1.085-1.085-1.085m1.085 1.085L5.25 16.5m7.5 0l1-1.085m-1.085 1.085l-1.085 1.085m0 0L8.25 18.75m8.25-2.25l-1.085 1.085" />
    </svg>
  ),
  discover: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  portfolio: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
  ),
  messages: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.722.534a2.25 2.25 0 01-2.122-2.193v-5.271a1.125 1.125 0 011.125-1.125h3.722zM12 18.75a.375.375 0 00.375.375h.008a.375.375 0 00.375-.375v-.75h-.75v.75zM12 15a.375.375 0 01.375-.375h.008a.375.375 0 01.375.375v.008a.375.375 0 01-.375.375h-.008a.375.375 0 01-.375-.375v-.008zM12 11.25a.375.375 0 00.375.375h.008a.375.375 0 00.375-.375v-.75h-.75v.75zM7.5 15a.375.375 0 01.375-.375h.008a.375.375 0 01.375.375v.008a.375.375 0 01-.375.375h-.008a.375.375 0 01-.375-.375v-.008zM7.5 11.25a.375.375 0 00.375.375h.008a.375.375 0 00.375-.375v-.75h-.75v.75zM7.5 7.5a.375.375 0 01.375-.375h.008a.375.375 0 01.375.375v.008a.375.375 0 01-.375.375h-.008a.375.375 0 01-.375-.375v-.008zM3.75 9.75a3.75 3.75 0 013.75-3.75h6c.414 0 .75.336.75.75v1.5c0 .414-.336.75-.75.75h-6a2.25 2.25 0 00-2.25 2.25v6.75c0 .414-.336.75-.75.75s-.75-.336-.75-.75v-8.25z" />
    </svg>
  ),
  settings: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-1.226.554-.22 1.198-.059 1.605.345l.305.352a.75.75 0 001.274 0l.305-.352c.407-.404 1.05-.566 1.605-.345.554.22 1.02.684 1.11 1.226l.048.282a.75.75 0 001.423.23l.305-.352c.407-.404 1.05-.566 1.605-.345.554.22 1.02.684 1.11 1.226l.048.282a.75.75 0 001.423.23l.305-.352c.407-.404 1.05-.566 1.605-.345.554.22 1.02.684 1.11 1.226l.048.282a.75.75 0 001.423.23l.305-.352c.407-.404 1.05-.566 1.605-.345.554.22 1.02.684 1.11 1.226l.048.282a.75.75 0 00.997.997l.282.048c.542.09.94.554 1.226 1.11.22.554.059 1.198-.345 1.605l-.352.305a.75.75 0 000 1.274l.352.305c.404.407.566 1.05.345 1.605-.22.554-.684 1.02-1.226 1.11l-.282.048a.75.75 0 00-.23 1.423l.352.305c.404.407.566 1.05.345 1.605-.22.554-.684 1.02-1.226 1.11l-.282.048a.75.75 0 00-.23 1.423l.352.305c.404.407.566 1.05.345 1.605-.22.554-.684 1.02-1.226 1.11l-.282.048a.75.75 0 00-.997.997l-.048.282c-.09.542-.56.94-1.11 1.226-.554.22-1.198.059-1.605-.345l-.305-.352a.75.75 0 00-1.274 0l-.305.352c-.407.404-1.05.566-1.605.345-.554-.22-1.02-.684-1.11-1.226l-.048-.282a.75.75 0 00-1.423-.23l-.305.352c-.407.404-1.05.566-1.605.345-.554-.22-1.02-.684-1.11-1.226l-.048-.282a.75.75 0 00-1.423-.23l-.305.352c-.407.404-1.05.566-1.605.345-.554-.22-1.02-.684-1.11-1.226l-.048-.282a.75.75 0 00-.997-.997l-.282-.048c-.542-.09-1.007-.56-1.226-1.11-.22-.554-.059-1.198.345-1.605l.352-.305a.75.75 0 000-1.274l-.352-.305c-.404-.407-.566-1.05-.345-1.605.22-.554.684-1.02 1.226-1.11l.282-.048a.75.75 0 00.23-1.423l-.352-.305c-.404-.407-.566-1.05-.345-1.605.22-.554.684-1.02 1.226-1.11l.282-.048a.75.75 0 00.997-.997l.048-.282zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" />
    </svg>
  ),
};

export const DashboardPage = ({ userType, onLogout }: { userType: 'investor' | 'startup', onLogout: () => void }) => {
    const [activePage, setActivePage] = useState<Page>('dashboard');

    const pageTitles: Record<Page, string> = {
        dashboard: userType === 'startup' ? 'Startup Dashboard' : 'Investor Dashboard',
        discover: 'Discover Startups',
        portfolio: 'My Portfolio',
        messages: 'Messages',
        settings: 'Settings',
    };
    
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Icons.dashboard },
        { id: 'discover', label: 'Discover', icon: Icons.discover },
        { id: 'portfolio', label: 'My Portfolio', icon: Icons.portfolio },
        { id: 'messages', label: 'Messages', icon: Icons.messages },
        { id: 'settings', label: 'Settings', icon: Icons.settings },
    ];
    
    const renderContent = () => {
        switch (activePage) {
            case 'dashboard':
                return userType === 'startup' ? <StartupDashboard /> : <InvestorDashboard />;
            case 'discover':
                return <DiscoverPage />;
            case 'portfolio':
                return <PortfolioPage userType={userType} />;
            case 'messages':
                return <MessagesPage />;
            case 'settings':
                return <SettingsPage />;
            default:
                return userType === 'startup' ? <StartupDashboard /> : <InvestorDashboard />;
        }
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <a href="#" className="logo">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                        </svg>
                        <span>StartupConnect</span>
                    </a>
                </div>
                <nav className="sidebar-nav">
                    {navItems.map(item => (
                         <a href="#" 
                            key={item.id} 
                            className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                            onClick={(e) => {
                                e.preventDefault();
                                setActivePage(item.id as Page);
                            }}>
                            {item.icon}
                            <span>{item.label}</span>
                        </a>
                    ))}
                </nav>
                <div className="sidebar-footer">
                     <button onClick={onLogout} className="logout-button">Logout</button>
                </div>
            </aside>
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <h1>{pageTitles[activePage]}</h1>
                    <div className="user-profile">
                        <span>Welcome back!</span>
                        <div className="avatar"></div>
                    </div>
                </header>
                <div className="dashboard-content">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};