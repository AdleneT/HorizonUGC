import { Github, Twitter, Linkedin } from 'lucide-react';
import './Footer.css';

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__grid">
                    {/* Brand */}
                    <div className="footer__brand">
                        <img src="/Logo_Horizon.svg" alt="Horizon Logo" className="footer__logo-img" />
                        <p className="footer__desc">
                            Empowering creators with next-generation AI video tools.
                        </p>
                        <div className="footer__socials">
                            <a href="#" aria-label="Github"><Github size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="footer__links">
                        <h4>Product</h4>
                        <a href="#">Features</a>
                        <a href="#">Pricing</a>
                        <a href="#">Showcase</a>
                    </div>

                    <div className="footer__links">
                        <h4>Company</h4>
                        <a href="#">About</a>
                        <a href="#">Blog</a>
                        <a href="#">Careers</a>
                    </div>

                    <div className="footer__links">
                        <h4>Legal</h4>
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#">License</a>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>&copy; {new Date().getFullYear()} Horizon. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};
