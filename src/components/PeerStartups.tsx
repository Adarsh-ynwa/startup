/** @jsxImportSource preact */
import { useMemo } from 'preact/hooks';

type Peer = {
  name: string;
  sector: string;
  stage: 'Pre‑seed' | 'Seed' | 'Series A' | 'Series B';
  valuation: number; // USD
  investors: string[];
  lastRound: { amount: number; month: string; year: number };
};

function money(n: number) {
  if (n >= 1_000_000_000) return `$${(n/1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `$${(n/1_000_000).toFixed(1)}M`;
  return `$${(n/1_000).toFixed(0)}K`;
}

export default function PeerStartups() {
  const peers = useMemo<Peer[]>(() => ([
    { name:'FluxAI',     sector:'DevTools / AI',   stage:'Seed',     valuation: 42_000_000,  investors:['Signal Peak','Indigo Angels'], lastRound:{ amount:5_000_000, month:'Jun', year:2025 } },
    { name:'MedNimbus',  sector:'HealthTech',      stage:'Series A', valuation:165_000_000,  investors:['NorthBridge','Atlas Capital'],   lastRound:{ amount:28_000_000, month:'Apr', year:2025 } },
    { name:'RouteHive',  sector:'Logistics / SaaS',stage:'Seed',     valuation: 36_000_000,  investors:['ProtoFund','LaunchPad'],        lastRound:{ amount:4_200_000,  month:'Dec', year:2024 } },
    { name:'GreenCharge',sector:'Climate / Energy',stage:'Series B', valuation:520_000_000,  investors:['Helios','Ecometrix','Earthseed'],lastRound:{ amount:95_000_000, month:'Aug', year:2025 } },
    { name:'RetailIQ',   sector:'E‑commerce AI',   stage:'Pre‑seed', valuation: 9_500_000,   investors:['Angel Syndicate'],              lastRound:{ amount:1_000_000,  month:'May', year:2025 } },
    { name:'FarmSense',  sector:'AgriTech',        stage:'Seed',     valuation: 24_000_000,  investors:['SeedWorks'],                    lastRound:{ amount:3_000_000,  month:'Mar', year:2025 } },
  ]), []);

  return (
    <div className="peer-panel">
      <div className="panel-head">
        <div>
          <h3>Peer Startups</h3>
          <p className="sub">Comparable examples (mock data)</p>
        </div>
      </div>

      <div className="cards-grid">
        {peers.map((p) => (
          <article key={p.name} className="peer-card">
            <header className="card-top">
              <div className="title">
                <div className="name">{p.name}</div>
                <div className={`stage tag ${p.stage.replace(/\s+/g,'').toLowerCase()}`}>{p.stage}</div>
              </div>
              <div className="sector">{p.sector}</div>
            </header>

            <section className="metric-row">
              <div className="metric">
                <div className="label">Valuation</div>
                <div className="value">{money(p.valuation)}</div>
              </div>
              <div className="metric">
                <div className="label">Last Round</div>
                <div className="value">{`${p.lastRound.month} ${p.lastRound.year} · ${money(p.lastRound.amount)}`}</div>
              </div>
            </section>

            <footer className="investors">
              <div className="label">Investors</div>
              <div className="list">
                {p.investors.map(v => <span className="pill" key={v}>{v}</span>)}
              </div>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
