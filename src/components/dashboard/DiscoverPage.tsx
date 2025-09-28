/** @jsxImportSource preact */

export const DiscoverPage = () => (
    <div className="discover-page">
        <div className="discover-filters">
            <input type="search" placeholder="Search for startups..." className="discover-search" />
            <select>
                <option>All Sectors</option>
                <option>FinTech</option>
                <option>CleanTech</option>
                <option>AI</option>
            </select>
            <select>
                <option>All Stages</option>
                <option>Pre-seed</option>
                <option>Seed</option>
                <option>Series A</option>
            </select>
            <button className="btn-primary">Apply Filters</button>
        </div>
        <div className="dashboard-grid discover-grid">
            {/* Placeholder startup cards */}
            {Array.from({ length: 6 }).map((_, i) => (
                <div className="widget startup-card" key={i}>
                    <h3>InnovateAI #{i + 1}</h3>
                    <p className="widget-subtitle">AI / Seed Stage</p>
                    <p>A brief one-liner about what this amazing startup does to change the world.</p>
                    <div className="startup-card-footer">
                        <span>$500k Ask</span>
                        <button className="btn-secondary">View Profile</button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);
