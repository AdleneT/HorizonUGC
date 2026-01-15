import { Button } from '../ui/Button';
import { Play, Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react';
import './Hero.css';

export const Hero = () => {
    return (
        <section className="hero">
            <div className="hero__bg-blob"></div>

            <div className="hero__container">
                <div className="hero__content">
                    <div className="hero__badge">
                        <Sparkles size={14} className="text-primary" />
                        <span>Nouvelle ère de l'UGC Performance</span>
                    </div>

                    <h1 className="hero__title">
                        Créez des vidéos UGC IA.<br />
                        <span className="text-secondary">grâce à la puissance</span> <br />
                        <img src="/Logo_Horizon.svg" alt="Horizon" style={{ height: '1.2em', verticalAlign: 'middle', display: 'inline-block' }} />
                    </h1>

                    <p className="hero__subtitle">
                        Générez des vidéos UGC ultra réalistes pour TikTok Ads et Meta,
                        orchestrées par un agent IA pensé pour la performance.
                    </p>

                    <div className="hero__actions">
                        <Button size="lg" icon={<TrendingUp size={16} />}>
                            Demander une démo
                        </Button>
                        <Button variant="secondary" size="lg" icon={<Play size={16} />}>
                            Voir les exemples
                        </Button>
                    </div>
                </div>

                {/* PHONE VISUAL - CLEANED UP */}
                <div className="hero__visual">
                    <div className="phone-mockup">
                        <div className="phone-notch"></div>
                        <div className="phone-screen">
                            {/* Clean Video Overlay */}
                            <div className="video-overlay">
                                {/* Just a simple clean Influencer view */}
                                <img
                                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60"
                                    alt="UGC Influencer"
                                    className="video-content"
                                />

                                <div className="play-button-overlay">
                                    <div className="play-circle">
                                        <Play size={20} fill="currentColor" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating Element: Influencer Profile Match */}
                    <div className="clean-badge">
                        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="Avatar" className="badge-avatar" />
                        <div className="badge-info">
                            <span className="badge-name">Léa</span>
                            <span className="badge-sub">Performance +155% ⚡</span>
                        </div>
                        <CheckCircle2 size={24} fill="black" color="white" />
                    </div>
                </div>
            </div>
        </section>
    );
};
