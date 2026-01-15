import { Button } from '../ui/Button';
import { Sparkles } from 'lucide-react';
import './CallToAction.css';

export const CallToAction = () => {
    return (
        <section className="cta">
            <div className="cta__bg"></div>

            <div className="section-container">
                <div className="cta__content">
                    <h2 className="cta__title">
                        Prêt à scaler votre stratégie UGC ?
                    </h2>
                    <p className="cta__desc">
                        Rejoignez les agences et marques qui ont choisi l'automatisation intelligente.
                    </p>
                    <div className="cta__actions">
                        <Button size="lg" icon={<Sparkles size={18} />}>
                            Voir une démo
                        </Button>
                        <Button variant="secondary" size="lg">
                            Accéder à la plateforme
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};
