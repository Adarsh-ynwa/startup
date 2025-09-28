/** @jsxImportSource preact */

export const PortfolioPage = ({ userType }: { userType: 'investor' | 'startup' }) => (
    <div className="portfolio-page">
        {userType === 'investor' ? (
            <div className="dashboard-grid">
                {/* Investor View */}
                {Array.from({ length: 4 }).map((_, i) => (
                     <div className="widget portfolio-item" key={i}>
                        <h3>EcoSolutions #{i + 1}</h3>
                        <p className="widget-subtitle">Invested: $250,000</p>
                        <div className="portfolio-metrics">
                            <div><span>Valuation:</span> <strong>$5M</strong></div>
                            <div><span>Ownership:</span> <strong>5%</strong></div>
                            <div><span>Last Update:</span> <span className="update-highlight">Milestone Reached</span></div>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="dashboard-grid">
                {/* Startup View */}
                {Array.from({ length: 3 }).map((_, i) => (
                    <div className="widget portfolio-item" key={i}>
                        <h3>Vision Ventures #{i + 1}</h3>
                        <p className="widget-subtitle">Lead Investor</p>
                         <div className="portfolio-metrics">
                            <div><span>Invested:</span> <strong>$250,000</strong></div>
                            <div><span>Contact:</span> <strong>john.smith@vision.vc</strong></div>
                            <div><span>Shares:</span> <strong>500,000</strong></div>
                        </div>
                    </div>
                ))}
            </div>
        )}
    </div>
);
