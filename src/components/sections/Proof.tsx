import { Plus } from 'lucide-react';
import './Proof.css';

export const Proof = () => {
    return (
        <section className="proof">
            <div className="section-container">
                {/* LOGOS */}
                <div className="logos-section">
                    <p className="logos-title">Compatible avec vos plateformes favorites</p>
                    <div className="logos-grid">
                        <span className="logo-text">TikTok Ads</span>
                        <span className="logo-text">Meta Ads</span>
                        <span className="logo-text">YouTube Shorts</span>
                        <span className="logo-text">Shopify</span>
                        <span className="logo-text">WooCommerce</span>
                    </div>
                </div>

                {/* FAQ */}
                <div className="faq-section">
                    <h2 className="section-title">Questions Fréquentes</h2>
                    <div className="faq-grid">
                        <div className="faq-item">
                            <div className="faq-question">
                                <span>Est-ce compatible avec le Business Manager ?</span>
                                <Plus size={20} />
                            </div>
                            <div className="faq-answer">
                                Oui, tous nos exports sont formatés 9:16 haute qualité, prêts à être uploadés dans votre gestionnaire de publicités.
                            </div>
                        </div>

                        <div className="faq-item">
                            <div className="faq-question">
                                <span>Les droits d'image sont-ils inclus ?</span>
                                <Plus size={20} />
                            </div>
                            <div className="faq-answer">
                                Absolument. Vous possédez les droits commerciaux à perpétuité pour toutes les vidéos générées sur la plateforme.
                            </div>
                        </div>

                        <div className="faq-item">
                            <div className="faq-question">
                                <span>Puis-je cloner ma propre voix ?</span>
                                <Plus size={20} />
                            </div>
                            <div className="faq-answer">
                                Oui, notre plan Pro permet de cloner votre voix ou celle de votre porte-parole pour une cohérence de marque totale.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
