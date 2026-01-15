import { ArrowDown } from 'lucide-react';
import './HowItWorks.css';

const steps = [
    {
        num: "01",
        title: "Casting IA",
        desc: "Sélectionnez votre influenceur IA parmis une large sélection de modèles.",
        img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&fit=crop",
        type: "phone"
    },
    {
        num: "02",
        title: "Briefing",
        desc: "Remplissez le formulaire et laissez notre IA générer le script parfait pour un rendu premium et ultra réaliste.",
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&fit=crop",
        type: "tablet"
    },
    {
        num: "03",
        title: "Génération",
        desc: "Rendu de haute qualité en temps réel. Voix clonée, lip-sync parfait.",
        img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&fit=crop",
        type: "phone"
    }
];

export const HowItWorks = () => {
    return (
        <section className="how-it-works">
            <div className="section-container">
                <div className="section-header">
                    <h2 className="section-title">Workflow Studio</h2>
                    <p className="section-subtitle">Du concept à la conversion en 3 étapes.</p>
                </div>

                <div className="timeline-vertical">
                    <div className="timeline-line"></div>

                    {steps.map((step, index) => (
                        <div key={index} className={`timeline-row ${index % 2 === 0 ? 'left' : 'right'}`}>
                            <div className="timeline-content">
                                <span className="step-num">{step.num}</span>
                                <h3>{step.title}</h3>
                                <p>{step.desc}</p>
                            </div>

                            <div className="timeline-visual-wrapper">
                                <div className={`device-mockup ${step.type}`}>
                                    <div className="device-notch"></div>
                                    <div className="device-screen">
                                        <img src={step.img} alt={step.title} />
                                    </div>
                                </div>
                            </div>

                            <div className="timeline-dot">
                                <div className="inner-dot"></div>
                            </div>
                        </div>
                    ))}

                    <div className="timeline-end">
                        <ArrowDown size={24} />
                    </div>
                </div>
            </div>
        </section>
    );
};
