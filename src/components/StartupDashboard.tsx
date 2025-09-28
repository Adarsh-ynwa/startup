/** @jsxImportSource preact */
import { useState, useEffect } from "preact/hooks";
import { RadialProgress } from "./RadialProgress";
import { PitchDeckAnalyzer } from "./PitchDeckAnalyzer";
import PitchDeckChatbot from "./PitchDeckChatBot";
import PeerStartups from "./PeerStartups";


export const StartupDashboard = () => {
  const [fundingData, setFundingData] = useState({
    percentage: 0,
    raised: 0,
    investors: 0,
    daysRemaining: 0,
  });

  const [engagementLogs, setEngagementLogs] = useState<string[]>([]);

  useEffect(() => {
    // Fetch funding progress data from backend API
    fetch("/api/funding-progress")
      .then((res) => res.json())
      .then((data) => setFundingData(data))
      .catch(() => {
        // Fallback demo data if API fails
        setFundingData({ percentage: 75, raised: 375000, investors: 42, daysRemaining: 21 });
      });

    // Fetch investor engagement logs from backend API
    fetch("/api/investor-engagement")
      .then((res) => res.json())
      .then((logs) => setEngagementLogs(logs))
      .catch(() => {
        setEngagementLogs([
          "Vision Ventures viewed your deck",
          "John Smith downloaded financials",
          "Growth Capital requested a meeting",
          "8 new profile views",
        ]);
      });
  }, []);

  return (
    <div className="dashboard-grid">
      <div className="widget fundraising-widget">
        <h3>Fundraising Progress</h3>
        <p className="widget-subtitle">Seed Round: $500,000 Goal</p>
        <div className="fundraising-content">
          <RadialProgress percentage={fundingData.percentage} />
          <div className="fundraising-stats">
            <div>
              <span className="stat-value">${fundingData.raised.toLocaleString()}</span>
              <span className="stat-label">Raised</span>
            </div>
            <div>
              <span className="stat-value">{fundingData.investors}</span>
              <span className="stat-label">Investors</span>
            </div>
            <div>
              <span className="stat-value">{fundingData.daysRemaining} days</span>
              <span className="stat-label">Remaining</span>
            </div>
          </div>
        </div>
      </div>
      <div className="widget engagement-widget">
        <h3>Investor Engagement</h3>
        <p className="widget-subtitle">Analytics for the last 7 days</p>
        <ul className="engagement-list">
          {engagementLogs.map((log, idx) => (
            <li key={idx}>{log}</li>
          ))}
        </ul>
      </div>

      {/* New Chatbot widget */}
      <div className="widget chatbot-widget">
        <PitchDeckChatbot  />
      </div>
       <div className="widget peers-widget">
        <PeerStartups />
      </div>



     
      <PitchDeckAnalyzer />
    </div>
  );
};
