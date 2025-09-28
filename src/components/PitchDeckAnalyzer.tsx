/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import { GoogleGenAI } from "@google/genai";
import { SimpleMarkdownParser } from './SimpleMarkdownParser';

export const PitchDeckAnalyzer = () => {
  const [pitchDeckText, setPitchDeckText] = useState('');
  const [analysisResult, setAnalysisResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!pitchDeckText.trim()) {
      setError('Please paste your pitch deck content first.');
      return;
    }
    setIsLoading(true);
    setError('');
    setAnalysisResult('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Act as an expert venture capital analyst and pitch coach. Your feedback must be structured, actionable, and encouraging. Analyze the provided pitch deck content and provide a summary with the following sections, using markdown for formatting:

### Overall Impression
Provide a brief, high-level summary of the pitch. Is it compelling? What is the initial gut reaction?

### Strengths
- **Clarity of Vision:** How well is the mission and vision articulated?
- **Problem/Solution Fit:** Is the problem significant and the solution unique and effective?
- **Market Opportunity:** Is the market size (TAM, SAM, SOM) well-researched and presented?
- **Business Model:** Is the revenue model clear and viable?

### Areas for Improvement
- **Financial Projections:** Are the financials realistic? Are key metrics like CAC, LTV, and burn rate addressed? Suggest specific improvements.
- **Go-to-Market Strategy:** Is the plan for acquiring customers clear and convincing?
- **Team:** Is the team's expertise highlighted effectively?
- **The Ask:** Is it clear how much is being raised and how the funds will be used?

### Actionable Next Steps
Provide 3-5 concrete, bullet-pointed suggestions for the founder to implement immediately to improve the deck.

Here is the pitch deck content:
---
${pitchDeckText}`;
      const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
      setAnalysisResult(response.text);
    } catch (e) {
      console.error(e);
      setError('An error occurred while analyzing the pitch deck. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="widget analyzer-widget">
        <h3>AI Pitch Deck Analyzer</h3>
        <div className="analyzer-content">
            <form className="pitch-form" onSubmit={(e) => { e.preventDefault(); handleAnalyze(); }}>
              <textarea
                id="pitch-deck"
                className="pitch-textarea"
                value={pitchDeckText}
                onInput={(e) => setPitchDeckText((e.target as HTMLTextAreaElement).value)}
                placeholder="Paste your full pitch deck text here for analysis..."
                disabled={isLoading}
                aria-label="Pitch deck content input"
              />
              <button type="submit" className="analyze-button" disabled={isLoading}>
                {isLoading ? 'Analyzing...' : 'Analyze Pitch Deck'}
              </button>
            </form>
            <div className="analyzer-results">
              {isLoading && <div className="loader" aria-label="Loading analysis"></div>}
              {error && <div className="error-message" role="alert">{error}</div>}
              {!isLoading && !error && analysisResult && <SimpleMarkdownParser text={analysisResult} />}
              {!isLoading && !error && !analysisResult && (
                <div className="placeholder">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m15.75 15.75-2.489-2.489m0 0a3.375 3.375 0 1 0-4.773-4.773 3.375 3.375 0 0 0 4.774 4.774ZM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                  <p>Your analysis will appear here.</p>
                </div>
              )}
            </div>
        </div>
    </div>
  );
};