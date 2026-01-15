import { useRef } from 'react';
import { useScrollY } from '../../hooks/useScrollY';
import { Brain } from 'lucide-react';
import './AIAgent.css';

const agents = [
    { img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop", top: "10%", left: "20%", delay: 0 },
    { img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop", top: "20%", right: "15%", delay: 0.2 },
    { img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop", bottom: "15%", left: "30%", delay: 0.4 },
    { img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop", bottom: "25%", right: "25%", delay: 0.1 }
];

export const AIAgent = () => {
    const scrollY = useScrollY();
    const sectionRef = useRef<HTMLElement>(null);
    const offset = (scrollY - (sectionRef.current?.offsetTop || 0)) * 0.1;

    return (
        <section ref={sectionRef} id="agent" className="ai-agent">
            <div className="section-container">
                <div className="agent-center-stage">

                    <div className="agent-core">
                        <div className="brain-container">
                            <Brain size={48} color="white" />
                        </div>
                        <h2>L'agent ORION v1</h2>
                        <p>Il ne génère pas juste une vidéo. Il crée des expériences, analyse et optimise en temps réel.</p>
                    </div>

                    {/* Orbiting Profiles */}
                    <div className="orbit-field">
                        {agents.map((agent, i) => (
                            <div
                                key={i}
                                className="orbit-profile"
                                style={{
                                    top: agent.top,
                                    left: agent.left,
                                    right: agent.right,
                                    bottom: agent.bottom,
                                    transform: `translateY(${offset * (i % 2 === 0 ? 1 : -1)}px)`
                                }}
                            >
                                <img src={agent.img} alt="Agent" />
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};
