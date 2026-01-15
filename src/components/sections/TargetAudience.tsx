import { Building, ShoppingBag, Rocket } from 'lucide-react';
import './TargetAudience.css';

const audiences = [
    {
        icon: <Building size={32} />,
        title: "Agences Marketing",
        desc: "Ne refusez plus de clients par manque de ressources créatives.",
        features: ["White-label possible", "Volume élevé", "Qualité premium"]
    },
    {
        icon: <ShoppingBag size={32} />,
        title: "Marques D2C",
        desc: "Testez des angles créatifs et réduisez votre CPA.",
        features: ["Ads qui convertissent", "A/B Testing massif", "Brand safety"]
    },
    {
        icon: <Rocket size={32} />,
        title: "Entrepreneurs",
        desc: "Lancez vos campagnes TikTok Shop sans montrer votre visage.",
        features: ["Zéro matériel requis", "Scripts viraux", "Go-to-market rapide"]
    }
];

export const TargetAudience = () => {
    return (
        <section id="pour-qui" className="target-audience">
            <div className="section-container">
                <div className="section-header">
                    <h2 className="section-title">Conçu pour la Performance</h2>
                    <p className="section-subtitle">
                        <img src="/Logo_Horizon.svg" alt="Horizon" className="inline-logo" style={{ height: '1.2em', verticalAlign: 'middle', display: 'inline-block', margin: '0 0.2rem' }} /> s'adapte à votre échelle, que vous soyez un solopreneur ou une multinationale.
                    </p>
                </div>

                <div className="audience-grid">
                    {audiences.map((audience, index) => (
                        <div key={index} className="audience-card">
                            <div className="audience-icon">{audience.icon}</div>
                            <h3>{audience.title}</h3>
                            <p>{audience.desc}</p>
                            <div className="audience-divider"></div>
                            <ul className="audience-features">
                                {audience.features.map((feat, i) => (
                                    <li key={i}>{feat}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
