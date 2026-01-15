import { X, Check } from 'lucide-react';
import './ProblemSolution.css';

export const ProblemSolution = () => {
    return (
        <section className="problem-solution">
            <div className="section-container">
                <div className="section-header">
                    <h2 className="section-title">Why content creation feels stuck</h2>
                    <p className="section-subtitle">
                        The old way of making videos is slow, expensive, and unscalable.
                    </p>
                </div>

                <div className="comparison-grid">
                    {/* The Problem */}
                    <div className="card card--problem">
                        <div className="card-header">
                            <h3>Traditional Creation</h3>
                            <span className="badge badge--error">The Hard Way</span>
                        </div>
                        <ul className="list">
                            <li>
                                <div className="icon-box icon-box--error"><X size={18} /></div>
                                <span>Hours spent writing scripts</span>
                            </li>
                            <li>
                                <div className="icon-box icon-box--error"><X size={18} /></div>
                                <span>Expensive equipment & software</span>
                            </li>
                            <li>
                                <div className="icon-box icon-box--error"><X size={18} /></div>
                                <span>Inconsistent quality</span>
                            </li>
                            <li>
                                <div className="icon-box icon-box--error"><X size={18} /></div>
                                <span>Days to produce one video</span>
                            </li>
                        </ul>
                    </div>

                    {/* The Solution */}
                    <div className="card card--solution">
                        <div className="glow-effect"></div>
                        <div className="card-header">
                            <h3>Horizon AI</h3>
                            <span className="badge badge--success">The Smart Way</span>
                        </div>
                        <ul className="list">
                            <li>
                                <div className="icon-box icon-box--success"><Check size={18} /></div>
                                <span>Instant script generation</span>
                            </li>
                            <li>
                                <div className="icon-box icon-box--success"><Check size={18} /></div>
                                <span>Cloud-based AI studio</span>
                            </li>
                            <li>
                                <div className="icon-box icon-box--success"><Check size={18} /></div>
                                <span>Professional 4K output</span>
                            </li>
                            <li>
                                <div className="icon-box icon-box--success"><Check size={18} /></div>
                                <span>Minutes to go viral</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
