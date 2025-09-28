/** @jsxImportSource preact */
import { useState, useEffect, useRef } from 'preact/hooks';

// --- Custom Hooks ---

const useIntersectionObserver = (options: IntersectionObserverInit) => {
    const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
    const [node, setNode] = useState<HTMLElement | null>(null);

    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        if (observer.current) observer.current.disconnect();

        observer.current = new window.IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setEntry(entry);
                observer.current?.disconnect();
            }
        }, options);

        const { current: currentObserver } = observer;
        if (node) currentObserver.observe(node);

        return () => currentObserver.disconnect();
    }, [node, options]);

    // FIX: Use `as const` to ensure TypeScript infers a tuple type instead of an array of a union type.
    // This resolves the error where the ref was incorrectly typed as potentially being a boolean.
    return [setNode, !!entry?.isIntersecting] as const;
};


const useCountUp = (end: number, duration: number = 2000) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect();
    }, []);
    
    useEffect(() => {
        if (!inView) return;
        
        let start = 0;
        const startTime = Date.now();
        
        const frame = () => {
            const now = Date.now();
            const progress = (now - startTime) / duration;
            const current = Math.min(Math.floor(end * progress), end);
            setCount(current);
            if (progress < 1) {
                requestAnimationFrame(frame);
            } else {
                 setCount(end);
            }
        };
        requestAnimationFrame(frame);

    }, [end, duration, inView]);

    // FIX: Use `as const` to ensure TypeScript infers a tuple type `[RefObject, number]`.
    // This fixes errors where the ref was incorrectly typed as `number | RefObject` and `count` was also incorrectly typed.
    return [ref, count] as const;
}

const ScrollReveal = ({ children }: { children: preact.ComponentChildren }) => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
    return (
        <div ref={ref} className={`scroll-reveal ${isVisible ? 'visible' : ''}`}>
            {children}
        </div>
    );
};


// --- Component ---

export const LandingPage = ({ onSelectUser }: { onSelectUser: (type: 'investor' | 'startup') => void }) => {
    const testimonials = [
        { quote: "StartupConnect's AI analyst is a game-changer. We secured our seed round in record time!", author: "Jane Doe, CEO of InnovateAI" },
        { quote: "As an investor, the deal flow is unmatched. The transparency and ESG tracking are exactly what the industry needs.", author: "John Smith, Partner at Vision Ventures" },
        { quote: "The platform simplified our entire fundraising process. The blockchain-backed smart contracts gave our investors immense confidence.", author: "Emily Chen, Founder of EcoSolutions" },
    ];
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    const [fundingRef, fundingCount] = useCountUp(7.2 * 1000); // For decimal
    const [startupsRef, startupsCount] = useCountUp(1500);
    const [investorsRef, investorsCount] = useCountUp(8000);
    const [countriesRef, countriesCount] = useCountUp(120);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [testimonials.length]);

    return (
    <div className="landing-page">
        <header className="main-header">
            <div className="container">
                <a href="#" className="logo">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>
                    <span>StartupConnect</span>
                </a>
                <nav className="main-nav">
                    <a href="#">Features</a>
                    <a href="#">Pricing</a>
                    <a href="#">About Us</a>
                    <a href="#">Contact</a>
                </nav>
                <div className="header-actions">
                    <button onClick={() => onSelectUser('investor')} className="btn-secondary">Log In</button>
                    <button onClick={() => onSelectUser('startup')} className="btn-primary">Sign Up</button>
                </div>
            </div>
        </header>

        <main>
            <section className="hero-section">
                <div className="container">
                    <h1 className="hero-title gradient-text">Empowering Innovation, Connecting Global Startups with Investors.</h1>
                    <p className="hero-subtitle">AI-powered, blockchain-backed, and sustainability-focused funding platform.</p>
                    <div className="hero-cta">
                        <button onClick={() => onSelectUser('startup')} className="cta-button">Get Started as a Startup</button>
                        <button onClick={() => onSelectUser('investor')} className="cta-button cta-secondary">Become an Investor Today</button>
                    </div>
                </div>
            </section>
            
            <section className="live-metrics-section">
                <div className="container">
                    <div className="metric-item">
                        <span className="metric-value" ref={fundingRef}>${(fundingCount / 1000).toFixed(1)}B+</span>
                        <span className="metric-label">Total Funding Raised</span>
                    </div>
                    <div className="metric-item">
                        <span className="metric-value" ref={startupsRef}>{startupsCount.toLocaleString()}+</span>
                        <span className="metric-label">Active Startups</span>
                    </div>
                    <div className="metric-item">
                        <span className="metric-value" ref={investorsRef}>{investorsCount.toLocaleString()}+</span>
                        <span className="metric-label">Verified Investors</span>
                    </div>
                     <div className="metric-item">
                        <span className="metric-value" ref={countriesRef}>{countriesCount}+</span>
                        <span className="metric-label">Countries Represented</span>
                    </div>
                </div>
            </section>

            <ScrollReveal>
                <section className="value-prop-section">
                    <div className="container">
                        <h2>Why StartupConnect?</h2>
                        <p className="section-subtitle">A unique blend of technology to foster growth and transparency.</p>
                        <div className="features">
                            <div className="feature-card">
                                <div className="feature-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 21.75l-.648-1.188a2.25 2.25 0 00-1.47-1.47L12.938 18l1.188-.648a2.25 2.25 0 001.47-1.47L16.25 15l.648 1.188a2.25 2.25 0 001.47 1.47L19.563 18l-1.188.648a2.25 2.25 0 00-1.47 1.47z" /></svg></div>
                                <h3>AI-Powered Matchmaking</h3>
                                <p>Our intelligent algorithms connect startups with the right investors based on deep analysis and preferences.</p>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg></div>
                                <h3>Blockchain Transparency</h3>
                                <p>Leverage the power of blockchain for secure, transparent, and auditable funding transactions.</p>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9m-9 9a9 9 0 00-9-9" /></svg></div>
                                <h3>Sustainability & Impact</h3>
                                <p>Monitor and showcase your startup's ESG impact with verifiable on-chain metrics.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </ScrollReveal>
            
            <ScrollReveal>
                <section className="testimonial-section">
                    <div className="container">
                        <h2>Success Stories</h2>
                         <div className="testimonial-carousel">
                            <div className="testimonial-content">
                                <p className="testimonial-quote">"{testimonials[currentTestimonial].quote}"</p>
                                <p className="testimonial-author">- {testimonials[currentTestimonial].author}</p>
                            </div>
                            <div className="testimonial-dots">
                                {testimonials.map((_, index) => (
                                    <span 
                                        key={index}
                                        className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                                        onClick={() => setCurrentTestimonial(index)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </ScrollReveal>
        </main>
        
        <footer className="main-footer">
            <div className="container">
                <p>&copy; {new Date().getFullYear()} StartupConnect. All rights reserved.</p>
                <div className="footer-links">
                    <a href="#">Terms of Service</a>
                    <a href="#">Privacy Policy</a>
                </div>
            </div>
        </footer>
    </div>
)};