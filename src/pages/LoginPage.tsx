/** @jsxImportSource preact */
import { useState, useMemo } from 'preact/hooks';

const PasswordStrengthMeter = ({ strength }: { strength: number }) => {
    const strengthText = useMemo(() => {
        if (strength >= 3) return 'Strong';
        if (strength === 2) return 'Medium';
        if (strength === 1) return 'Weak';
        return '';
    }, [strength]);

    const strengthClass = useMemo(() => {
        if (strength >= 3) return 'strong';
        if (strength === 2) return 'medium';
        if (strength === 1) return 'weak';
        return '';
    }, [strength]);
    
    return (
        <>
            <div className="password-strength-meter">
                <div className={`strength-bar ${strength >= 1 ? strengthClass : ''}`} />
                <div className={`strength-bar ${strength >= 2 ? strengthClass : ''}`} />
                <div className={`strength-bar ${strength >= 3 ? strengthClass : ''}`} />
            </div>
            <p className={`strength-text ${strengthClass}`}>{strengthText}</p>
        </>
    );
};


export const LoginPage = ({ userType, onLogin, onBack }: { userType: 'investor' | 'startup', onLogin: () => void, onBack: () => void }) => {
    const [isSigningUp, setIsSigningUp] = useState(true);
    const [formState, setFormState] = useState({
        startupName: '',
        investmentSector: '',
        email: '',
        password: '',
    });

    const handleInput = (e: Event) => {
        const { name, value } = e.target as HTMLInputElement;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const toggleMode = (e: Event) => {
        e.preventDefault();
        setIsSigningUp(!isSigningUp);
    };

    const passwordStrength = useMemo(() => {
        const password = formState.password;
        let score = 0;
        if (!password || password.length < 8) return 0;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++; // Lower and upper case
        if (/\d/.test(password)) score++; // Numbers
        if (/[^A-Za-z0-9]/.test(password)) score++; // Special characters
        return score;
    }, [formState.password]);

    const title = isSigningUp
        ? (userType === 'investor' ? 'Investor Sign Up' : 'Startup Sign Up')
        : (userType === 'investor' ? 'Investor Login' : 'Startup Login');

    const subtitle = isSigningUp
        ? `Create your ${userType} account to get started.`
        : 'Welcome back! Please enter your details.';
        
    return (
        <div className="login-container">
            <form className="login-form" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                <button type="button" onClick={onBack} className="back-button" aria-label="Go back">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="24" height="24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                </button>
                <h2>{title}</h2>
                <p>{subtitle}</p>

                {isSigningUp && userType === 'startup' && (
                    <div className="input-group">
                        <input type="text" id="startup-name" name="startupName" value={formState.startupName} onInput={handleInput} placeholder=" " required />
                        <label htmlFor="startup-name">Startup Name</label>
                    </div>
                )}
                {isSigningUp && userType === 'investor' && (
                    <div className="input-group">
                        <select id="investment-sector" name="investmentSector" value={formState.investmentSector} onInput={handleInput} className={formState.investmentSector ? 'has-value' : ''} required>
                            <option value="" disabled></option>
                            <option value="fintech">FinTech</option>
                            <option value="cleantech">CleanTech</option>
                            <option value="ai">AI</option>
                            <option value="biotech">Biotech</option>
                            <option value="saas">SaaS</option>
                        </select>
                        <label htmlFor="investment-sector">Investment Sector</label>
                    </div>
                )}
                <div className="input-group">
                    <input type="email" id="email" name="email" value={formState.email} onInput={handleInput} placeholder=" " required />
                    <label htmlFor="email">Email</label>
                </div>
                <div className="input-group">
                    <input type="password" id="password" name="password" value={formState.password} onInput={handleInput} placeholder=" " required />
                    <label htmlFor="password">Password</label>
                </div>

                {isSigningUp && formState.password.length > 0 && <PasswordStrengthMeter strength={passwordStrength} />}

                <button type="submit" className="analyze-button login-submit">
                    {isSigningUp ? 'Create Account' : 'Login'}
                </button>

                <div className="sso-divider">
                    <span>OR</span>
                </div>

                <div className="sso-buttons">
                    <button type="button" className="sso-button">
                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.19,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.19,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.19,22C17.6,22 21.5,18.33 21.5,12.33C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z" /></svg>
                        Continue with Google
                    </button>
                    <button type="button" className="sso-button">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H19M18.5,18.5V13.2A3.26,3.26 0 0,0 15.24,9.94C14.39,9.94 13.4,10.46 12.92,11.24V10.13H10.13V18.5H12.92V13.57C12.92,12.8 13.54,12.17 14.31,12.17A1.4,1.4 0 0,1 15.71,13.57V18.5H18.5M6.88,8.56A1.68,1.68 0 0,0 8.56,6.88C8.56,6 7.78,5.2 6.88,5.2A1.69,1.69 0 0,0 5.2,6.88C5.2,7.78 6,8.56 6.88,8.56M8.27,18.5V10.13H5.5V18.5H8.27Z" /></svg>
                        Continue with LinkedIn
                    </button>
                </div>


                <div className="form-toggle">
                    {isSigningUp ? 'Already have an account?' : "Don't have an account?"}
                    {' '}
                    <a href="#" onClick={toggleMode}>
                        {isSigningUp ? 'Log In' : 'Sign Up'}
                    </a>
                </div>
            </form>
        </div>
    );
};