/** @jsxImportSource preact */
import { PitchDeckAnalyzer } from './PitchDeckAnalyzer';

const portfolioData = [
    { label: 'FinTech', value: 40 },
    { label: 'AI', value: 75 },
    { label: 'CleanTech', value: 60 },
    { label: 'SaaS', value: 90 },
    { label: 'Biotech', value: 50 },
];

const SimpleBarChart = ({ data }: { data: { label: string, value: number }[] }) => (
    <div className="bar-chart">
        {data.map(item => (
            <div key={item.label} className="bar" style={{ height: `${item.value}%` }}>
                <span className="bar-label">{item.label}</span>
            </div>
        ))}
    </div>
);

export const InvestorDashboard = () => (
    <div className="dashboard-grid">
         <div className="widget portfolio-widget">
            <h3>Portfolio Summary</h3>
            <p className="widget-subtitle">Total Investment: $1.2M</p>
            <SimpleBarChart data={portfolioData} />
        </div>
        <div className="widget esg-widget">
            <h3>ESG Impact Dashboard</h3>
            <p className="widget-subtitle">Portfolio-wide Impact Score: 8.2/10</p>
             <div className="esg-metrics">
                <div className="esg-metric">
                    <span className="metric-icon">💨</span>
                    <span className="metric-value">1.2 tons</span>
                    <span>CO₂ Reduced</span>
                </div>
                <div className="esg-metric">
                     <span className="metric-icon">🌳</span>
                    <span className="metric-value">500</span>
                    <span>Trees Planted</span>
                </div>
                 <div className="esg-metric">
                     <span className="metric-icon">💼</span>
                    <span className="metric-value">85</span>
                    <span>Jobs Created</span>
                </div>
            </div>
        </div>
        <div className="widget discover-widget">
            <h3>AI-Powered Discovery</h3>
            <p className="widget-subtitle">Top matches for your criteria</p>
            <ul className="discover-list">
                <li><span>EcoSolutions</span> - CleanTech, Seed Stage</li>
                <li><span>DataWeave AI</span> - AI/ML, Series A</li>
                <li><span>QuantumLeap</span> - Deep Tech, Pre-seed</li>
            </ul>
        </div>
         <PitchDeckAnalyzer />
    </div>
);