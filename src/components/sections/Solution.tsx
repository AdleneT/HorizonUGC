import { useRef } from 'react';
import { useScrollY } from '../../hooks/useScrollY';
import { CheckCircle2 } from 'lucide-react';
import './Solution.css';

const influencers = [
    { id: 1, img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop", name: "Emma", type: "Lifestyle" },
    { id: 2, img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop", name: "Lucas", type: "Tech" },
    { id: 3, img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop", name: "Sarah", type: "Beauty" },
    { id: 4, img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop", name: "Chloe", type: "Fashion" }
];

export const Solution = () => {
    const scrollY = useScrollY();
    const sectionRef = useRef<HTMLElement>(null);

    // Simple parallax calculation based on scroll relative to section
    const sectionTop = sectionRef.current?.offsetTop || 0;
    const relativeScroll = scrollY - sectionTop;

    return (
        <section ref={sectionRef} id="solution" className="solution">
            <div className="section-container solution__container">

                {/* LEFT: STICKY TEXT */}
                <div className="solution__content">
                    <div className="sticky-wrapper">
                        <h2 className="section-title">
                            <img src="/Logo_Horizon.svg" alt="Horizon" style={{ height: '1.2em', display: 'block', marginBottom: '0.5rem' }} />
                            <span className="text-secondary">Nouvelle génération d'UGC.</span>
                        </h2>
                        <p className="section-subtitle">
                            Une technologie qui fusionne réalisme humain et intelligence marketing.
                            Fini les castings interminables.
                        </p>

                        <div className="solution__features">
                            <div className="feature-item">
                                <h3>Influenceurs Ultra réalistes</h3>
                                <p>Un réalisme poussé à l'extrême pour des vidéos authentiques et engageantes. Finis les erreurs de casting.</p>
                            </div>
                            <div className="feature-item">
                                <h3>Native & Indétectable</h3>
                                <p>Visages, voix et tics de langage indiscernables du réel.</p>
                            </div>
                            <div className="feature-item">
                                <h3>Performance First</h3>
                                <p>Optimisé pour le ROAS TikTok et Meta Ads.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT: PARALLAX STREAM */}
                <div className="solution__visuals">
                    <div className="parallax-stream">
                        {influencers.map((inf, index) => (
                            <div
                                key={inf.id}
                                className="influencer-card"
                                style={{
                                    transform: `translateY(${relativeScroll * (0.05 + index * 0.02)}px)`
                                }}
                            >
                                <img src={inf.img} alt={inf.name} />
                                <div className="card-overlay">
                                    <div className="card-info">
                                        <span className="name">{inf.name}</span>
                                        <span className="type">{inf.type}</span>
                                    </div>
                                    <CheckCircle2 size={20} fill="white" color="black" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
