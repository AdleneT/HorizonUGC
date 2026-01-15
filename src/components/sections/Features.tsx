import { Wand2, Mic, Video, Users, Zap, Layout } from 'lucide-react';
import './Features.css';

const featureList = [
    {
        icon: <Wand2 size={24} />,
        title: "AI Script Writer",
        desc: "Generate viral scripts in seconds from a simple prompt. Optimized for retention."
    },
    {
        icon: <Mic size={24} />,
        title: "Voice Cloning",
        desc: "Clone your own voice or choose from our premium library of AI narrators."
    },
    {
        icon: <Video size={24} />,
        title: "AI B-Roll Magic",
        desc: "Automatically matches your script with millions of royalty-free stock clips."
    },
    {
        icon: <Users size={24} />,
        title: "Digital Avatars",
        desc: "Create a lifelike digital twin to present your videos 24/7."
    },
    {
        icon: <Layout size={24} />,
        title: "Dynamic Captions",
        desc: "Auto-generated styling captions that keep viewers glued to the screen."
    },
    {
        icon: <Zap size={24} />,
        title: "Instant Rendering",
        desc: "Export 4K videos in minutes with our high-speed cloud rendering engine."
    }
];

export const Features = () => {
    return (
        <section id="features" className="features">
            <div className="section-container">
                <div className="section-header">
                    <h2 className="section-title">Everything you need to go viral</h2>
                    <p className="section-subtitle">
                        A complete suite of AI tools designed for modern content creators.
                    </p>
                </div>

                <div className="features-grid">
                    {featureList.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
