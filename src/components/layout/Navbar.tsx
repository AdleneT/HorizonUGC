import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
            <div className="navbar__container">
                <div className="navbar__logo">
                    <img src="/Logo_Horizon.svg" alt="Horizon Logo" className="logo-image" />
                </div>

                {/* Desktop Links */}
                <div className="navbar__links">
                    <a href="#solution" className="nav-link">Solution</a>
                    <a href="#agent" className="nav-link">Agent IA</a>
                    <a href="#pour-qui" className="nav-link">Pour qui ?</a>
                    <a href="#why-us" className="nav-link">Pourquoi nous ?</a>
                </div>

                <div className="navbar__actions">
                    <a href="#" className="nav-link">Connexion</a>
                    <Button size="sm">Demander une démo</Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="navbar__mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="navbar__mobile-menu">
                    <a href="#solution" onClick={() => setIsMobileMenuOpen(false)}>Solution</a>
                    <a href="#agent" onClick={() => setIsMobileMenuOpen(false)}>Agent IA</a>
                    <a href="#pour-qui" onClick={() => setIsMobileMenuOpen(false)}>Pour qui ?</a>
                    <a href="#why-us" onClick={() => setIsMobileMenuOpen(false)}>Pourquoi nous ?</a>
                    <hr />
                    <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Connexion</a>
                    <Button className="w-full">Demander une démo</Button>
                </div>
            )}
        </nav>
    );
};
