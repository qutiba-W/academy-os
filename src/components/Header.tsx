import React, { useEffect, useState } from 'react';
import { useGameStore, CourseType } from '../stores/gameStore';
import { Zap, Star, BookOpen, RotateCcw, Check, Code, Table } from 'lucide-react';

const Header: React.FC = () => {
    const {
        acts,
        currentActId,
        currentLevelId,
        playerStats,
        teacherMode,
        toggleTeacherMode,
        resetProgress,
        currentCourse,
        switchCourse
    } = useGameStore();

    const [showSaved, setShowSaved] = useState(false);
    const [prevXP, setPrevXP] = useState(playerStats.xp);

    const currentAct = acts.find(a => a.id === currentActId);
    const currentLevel = currentAct?.levels.find(l => l.id === currentLevelId);

    // Show "Saved" indicator when XP changes
    useEffect(() => {
        if (playerStats.xp !== prevXP) {
            setShowSaved(true);
            setPrevXP(playerStats.xp);
            const timer = setTimeout(() => setShowSaved(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [playerStats.xp, prevXP]);

    const handleResetProgress = () => {
        if (confirm('Are you sure you want to reset ALL progress? This cannot be undone!')) {
            resetProgress();
        }
    };

    const handleCourseSwitch = (course: CourseType) => {
        if (course !== currentCourse) {
            switchCourse(course);
        }
    };

    return (
        <header className="header-bar">
            {/* Course Tabs */}
            <div className="course-tabs">
                <button
                    className={`course-tab ${currentCourse === 'python' ? 'active' : ''}`}
                    onClick={() => handleCourseSwitch('python')}
                >
                    <Code size={18} />
                    <span>Python</span>
                </button>
                <button
                    className={`course-tab ${currentCourse === 'excel' ? 'active' : ''}`}
                    onClick={() => handleCourseSwitch('excel')}
                >
                    <Table size={18} />
                    <span>Excel</span>
                </button>
                <button
                    className={`course-tab ${currentCourse === 'ai' ? 'active' : ''}`}
                    onClick={() => handleCourseSwitch('ai')}
                >
                    <BookOpen size={18} />
                    <span>AI Theory</span>
                </button>
            </div>

            {/* Current Level Info */}
            <div className="level-info">
                <span className="level-badge">
                    ACT {currentActId} • Level {currentLevel?.levelNumber || 1}
                </span>
                <h1 className="level-title">{currentLevel?.title || 'Welcome'}</h1>
            </div>

            <div className="player-stats">
                {/* Saved Indicator */}
                {showSaved && (
                    <div className="saved-indicator">
                        <Check size={12} />
                        Saved
                    </div>
                )}

                <div className="stat-item">
                    <Star className="stat-icon" size={16} color="var(--google-yellow)" />
                    <div>
                        <span className="stat-value">{playerStats.xp}</span>
                        <span className="stat-label"> XP</span>
                    </div>
                </div>

                <div className="stat-item">
                    <Zap className="stat-icon" size={16} color="var(--google-green)" />
                    <div>
                        <span className="stat-value">Lv.{playerStats.level}</span>
                    </div>
                </div>

                <button
                    className={`btn ${teacherMode ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={toggleTeacherMode}
                    style={{ padding: '8px 12px' }}
                >
                    <BookOpen size={16} />
                    Hints
                </button>

                <button
                    className="btn btn-danger"
                    onClick={handleResetProgress}
                    style={{ padding: '8px 12px' }}
                    title="Reset all progress"
                >
                    <RotateCcw size={16} />
                </button>
            </div>

            <style>{`
                .course-tabs {
                    display: flex;
                    gap: 4px;
                    background: var(--bg-secondary);
                    padding: 4px;
                    border-radius: 12px;
                }
                
                .course-tab {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 20px;
                    background: transparent;
                    border: none;
                    border-radius: 8px;
                    color: var(--text-secondary);
                    font-size: 14px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                
                .course-tab:hover {
                    background: rgba(255, 255, 255, 0.05);
                    color: var(--text-primary);
                }
                
                .course-tab.active {
                    background: var(--google-blue);
                    color: white;
                    box-shadow: 0 2px 8px rgba(66, 133, 244, 0.3);
                }
                
                .course-tab.active:hover {
                    background: var(--google-blue);
                }
                
                .saved-indicator {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    padding: 4px 10px;
                    background: var(--google-green);
                    color: white;
                    border-radius: 4px;
                    font-size: 11px;
                    font-weight: 500;
                    animation: fadeIn 0.3s ease;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </header>
    );
};

export default Header;
