import React from 'react';
import { useGameStore, Act } from '../stores/gameStore';
import { Lock, CheckCircle } from 'lucide-react';

const Sidebar: React.FC = () => {
    const { acts, currentActId, setCurrentAct } = useGameStore();

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <div className="logo-icon">🐍</div>
                    <div className="logo-text">
                        <span className="logo-title">Python Insanity</span>
                        <span className="logo-subtitle">By Qutaiba W. Mantfaji</span>
                    </div>
                </div>
            </div>

            <nav className="act-nav">
                {acts.map((act) => (
                    <ActItem
                        key={act.id}
                        act={act}
                        isActive={act.id === currentActId}
                        onClick={() => act.unlocked && setCurrentAct(act.id)}
                    />
                ))}
            </nav>

            <div className="footer-credit">
                Built with <span style={{ color: 'var(--neon-red)' }}>❤</span> by{' '}
                <a href="#">Qutaiba W. Mantfaji</a>
            </div>
        </aside>
    );
};

interface ActItemProps {
    act: Act;
    isActive: boolean;
    onClick: () => void;
}

const ActItem: React.FC<ActItemProps> = ({ act, isActive, onClick }) => {
    const completedLevels = act.levels.filter(l => l.completed).length;
    const totalLevels = act.levels.length;

    return (
        <div
            className={`act-item ${isActive ? 'active' : ''} ${!act.unlocked ? 'locked' : ''} ${act.completed ? 'completed' : ''}`}
            onClick={onClick}
        >
            <div className="act-number">
                {act.completed ? (
                    <CheckCircle size={14} />
                ) : !act.unlocked ? (
                    <Lock size={14} />
                ) : (
                    act.id
                )}
            </div>
            <div className="act-info">
                <div className="act-title">{act.title}</div>
                <div className="act-progress">
                    {act.unlocked ? (
                        totalLevels > 0 ? `${completedLevels}/${totalLevels} levels` : 'Coming soon'
                    ) : (
                        'Locked'
                    )}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
