import { useRef } from 'react';
import { useScrollY } from '../../hooks/useScrollY';
import './WhyUs.css';

// Grid of background faces
const faces = [
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
];

export const WhyUs = () => {
    const scrollY = useScrollY();
    const sectionRef = useRef<HTMLElement>(null);
    const offset = (scrollY - (sectionRef.current?.offsetTop || 0)) * 0.05; // Slow parallax

    return (
        <section ref={sectionRef} id="why-us" className="why-us-visual">

            {/* Background Wall of Fame */}
            <div className="wall-of-fame" style={{ transform: `translateY(${offset}px)` }}>
                <div className="faces-grid">
                    {/* Repeated faces for pattern */}
                    {[...faces, ...faces, ...faces].map((src, i) => (
                        <div key={i} className="face-tile">
                            <img src={src} alt="Face" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="why-us-overlay"></div>

            <div className="section-container content-layer">
                <h2 className="section-title text-center">L'Échelle Industrielle</h2>

                <div className="stats-row">
                    <div className="stat-item">
                        <span className="stat-val">40+</span>
                        <span className="stat-label">Marques</span>
                    </div>

                    <div className="stat-divider"></div>

                    <div className="stat-item">
                        <span className="stat-val">+90%</span>
                        <span className="stat-label">de satisfaction</span>
                    </div>

                    <div className="stat-divider"></div>

                    <div className="stat-item">
                        <span className="stat-val">80%</span>
                        <span className="stat-label">de taux de conversion</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
