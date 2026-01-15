import { AlertTriangle, Clock, TrendingDown } from 'lucide-react';
import './Problem.css';

export const Problem = () => {
    return (
        <section className="problem">
            <div className="section-container">
                <div className="section-header">
                    <h2 className="section-title">Le marché de l'UGC est cassé.</h2>
                    <p className="section-subtitle">
                        Gérer des créateurs humains est un cauchemar logistique qui freine votre croissance.
                    </p>
                </div>

                <div className="problem__grid">
                    <div className="problem__card">
                        <div className="problem__icon-box">
                            <TrendingDown size={24} />
                        </div>
                        <h3>Coûts Exorbitants</h3>
                        <p>Payer 150€ à 500€ par vidéo pour un résultat incertain n'est plus viable à l'échelle.</p>
                    </div>

                    <div className="problem__card">
                        <div className="problem__icon-box">
                            <AlertTriangle size={24} />
                        </div>
                        <h3>Qualité Inégale</h3>
                        <p>Briefs non respectés, jeux d'acteurs amateurs, livraisons en retard... La gestion est un enfer.</p>
                    </div>

                    <div className="problem__card">
                        <div className="problem__icon-box">
                            <Clock size={24} />
                        </div>
                        <h3>Délais trop longs</h3>
                        <p>2 semaines pour recevoir une vidéo ? Sur TikTok, les trends changent en 24h.</p>
                    </div>
                </div>

                <div className="problem__transition">
                    <p className="transition-text">
                        Nous avons automatisé l'UGC, <span className="text-highlight">sans sacrifier l'humain.</span>
                    </p>
                </div>
            </div>
        </section>
    );
};
