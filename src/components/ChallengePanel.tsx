import React from 'react';
import { useGameStore } from '../stores/gameStore';
import { Target, Lightbulb, AlertTriangle, Rocket, ChevronRight } from 'lucide-react';

const ChallengePanel: React.FC = () => {
    const {
        acts,
        currentActId,
        currentLevelId,
        currentChallengeIndex,
        lastExecutionResult,
        teacherMode,
        showingProject,
        levelCompleted
    } = useGameStore();

    const currentAct = acts.find(a => a.id === currentActId);
    const currentLevel = currentAct?.levels.find(l => l.id === currentLevelId);
    const currentChallenge = currentLevel?.challenges[currentChallengeIndex];
    const currentProject = currentLevel?.project;

    // Professional text formatting
    const renderFormattedText = (text: string) => {
        if (!text) return null;

        return text.split('\n').map((line, i) => {
            // Empty lines
            if (!line.trim()) return <div key={i} style={{ height: '8px' }} />;

            // Concept headers
            if (line.startsWith('**CONCEPT:')) {
                return (
                    <h3 key={i} style={{
                        fontSize: '16px',
                        fontWeight: 700,
                        color: '#1a73e8',
                        margin: '0 0 12px 0',
                        paddingBottom: '8px',
                        borderBottom: '2px solid #e8f0fe'
                    }}>
                        {line.replace(/\*\*/g, '')}
                    </h3>
                );
            }

            // Key Principle boxes
            if (line.includes('**Key') || line.includes('**SCENARIO')) {
                return (
                    <div key={i} style={{
                        background: 'linear-gradient(135deg, #e8f0fe, #dbeafe)',
                        padding: '12px 16px',
                        borderLeft: '4px solid #1a73e8',
                        borderRadius: '0 8px 8px 0',
                        margin: '12px 0',
                        fontSize: '14px',
                        color: '#1e3a8a'
                    }}>
                        {line.replace(/\*\*/g, '')}
                    </div>
                );
            }

            // Section headers
            if (line.startsWith('**') && line.endsWith('**')) {
                return (
                    <h4 key={i} style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#374151',
                        margin: '14px 0 8px 0'
                    }}>
                        {line.replace(/\*\*/g, '')}
                    </h4>
                );
            }

            // Bullet points
            if (line.startsWith('•') || line.startsWith('- ')) {
                const bulletText = line.startsWith('•') ? line.substring(1).trim() : line.substring(2).trim();
                return (
                    <div key={i} style={{
                        display: 'flex',
                        gap: '8px',
                        paddingLeft: '8px',
                        margin: '6px 0',
                        fontSize: '14px',
                        color: '#4b5563'
                    }}>
                        <span style={{ color: '#1a73e8', fontWeight: 'bold' }}>•</span>
                        <span>{renderInlineBold(bulletText)}</span>
                    </div>
                );
            }

            // Regular paragraph
            return (
                <p key={i} style={{
                    margin: '6px 0',
                    fontSize: '14px',
                    lineHeight: 1.65,
                    color: '#4b5563'
                }}>
                    {renderInlineBold(line)}
                </p>
            );
        });
    };

    // Inline bold text rendering
    const renderInlineBold = (text: string): React.ReactNode => {
        if (!text.includes('**')) return text;

        const parts = text.split(/\*\*(.*?)\*\*/g);
        return parts.map((part, j) =>
            j % 2 === 1
                ? <strong key={j} style={{ color: '#1a73e8' }}>{part}</strong>
                : part
        );
    };

    // Show project if viewing project
    if (showingProject && currentProject) {
        return (
            <div className="challenge-panel">
                <div className="challenge-header" style={{ borderLeft: '4px solid var(--google-yellow)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <Rocket size={16} color="var(--google-yellow)" />
                        <h2 className="challenge-title" style={{ color: 'var(--google-yellow)' }}>
                            PROJECT: {currentProject.title}
                        </h2>
                    </div>
                    <p className="challenge-description">{currentProject.description}</p>
                </div>

                <div className="challenge-code">
                    <h3 style={{
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        marginBottom: '12px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Requirements
                    </h3>
                    <ul style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0
                    }}>
                        {currentProject.requirements.map((req, i) => (
                            <li key={i} style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '8px',
                                marginBottom: '8px',
                                fontSize: '14px',
                                color: 'var(--text-secondary)'
                            }}>
                                <ChevronRight size={14} color="var(--google-green)" style={{ marginTop: '3px', flexShrink: 0 }} />
                                {req}
                            </li>
                        ))}
                    </ul>

                    {/* Concepts covered */}
                    <div style={{ marginTop: '24px' }}>
                        <h3 style={{
                            fontSize: '12px',
                            color: 'var(--text-muted)',
                            marginBottom: '12px',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            Concepts Applied
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {currentProject.concepts.map((concept, i) => (
                                <span key={i} style={{
                                    background: 'var(--bg-tertiary)',
                                    padding: '4px 10px',
                                    borderRadius: '12px',
                                    fontSize: '11px',
                                    color: 'var(--google-blue)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px'
                                }}>
                                    {concept}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!currentChallenge) {
        return (
            <div className="challenge-panel">
                <div className="challenge-header">
                    <h2 className="challenge-title">No Challenge Loaded</h2>
                    <p className="challenge-description">Select a level to begin.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="challenge-panel">
            <div className="challenge-header">
                {/* Progress indicator */}
                <div style={{
                    display: 'flex',
                    gap: '6px',
                    marginBottom: '12px'
                }}>
                    {currentLevel?.challenges.map((_, i) => (
                        <div
                            key={i}
                            style={{
                                width: '24px',
                                height: '4px',
                                borderRadius: '2px',
                                background: i < currentChallengeIndex
                                    ? 'var(--google-green)'
                                    : i === currentChallengeIndex
                                        ? 'var(--google-blue)'
                                        : 'var(--border-light)'
                            }}
                        />
                    ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Target size={16} color="var(--google-blue)" />
                    <h2 className="challenge-title">{currentChallenge.title}</h2>
                    <span style={{
                        marginLeft: 'auto',
                        fontSize: '12px',
                        color: 'var(--text-muted)'
                    }}>
                        {currentChallengeIndex + 1} / {currentLevel?.challenges.length}
                    </span>
                </div>
                <div className="challenge-description">
                    {renderFormattedText(currentChallenge.description)}
                </div>

                {currentChallenge.expectedOutput && (
                    <div style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-muted)' }}>
                        <strong style={{ color: 'var(--google-blue)' }}>Expected Output:</strong>{' '}
                        <code style={{
                            background: 'var(--bg-tertiary)',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            color: 'var(--google-green)'
                        }}>
                            {currentChallenge.expectedOutput}
                        </code>
                    </div>
                )}
            </div>

            <div className="challenge-code">
                <h3 style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    marginBottom: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                }}>
                    Starter Code
                </h3>
                <pre className="code-block">
                    <code>{currentChallenge.starterCode}</code>
                </pre>

                {/* Teacher Mode: Show hints */}
                {teacherMode && currentChallenge.hints.length > 0 && (
                    <div style={{ marginTop: '16px' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '8px',
                            color: 'var(--google-yellow)'
                        }}>
                            <Lightbulb size={14} />
                            <span style={{ fontSize: '12px', fontWeight: 600 }}>HINTS</span>
                        </div>
                        <ul style={{
                            listStyle: 'none',
                            padding: 0,
                            fontSize: '13px',
                            color: 'var(--text-secondary)'
                        }}>
                            {currentChallenge.hints.map((hint, i) => (
                                <li key={i} style={{ marginBottom: '6px' }}>
                                    → {hint}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Concept Badge */}
                <div style={{ marginTop: '24px' }}>
                    <span style={{
                        background: 'var(--bg-tertiary)',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        color: 'var(--google-blue)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                    }}>
                        Concept: {currentChallenge.concept}
                    </span>
                </div>

                {/* Show project teaser if available */}
                {currentLevel?.project && !levelCompleted && (
                    <div style={{
                        marginTop: '24px',
                        padding: '12px',
                        background: '#fef7e0',
                        borderRadius: '8px',
                        border: '1px solid #fdd835'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Rocket size={14} color="var(--google-yellow)" />
                            <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)' }}>
                                Complete all challenges to unlock: <strong>{currentLevel.project.title}</strong>
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {/* Error Display */}
            {lastExecutionResult && !lastExecutionResult.success && lastExecutionResult.error && (
                <div className="error-display">
                    <div className="error-title">
                        <AlertTriangle size={14} style={{ marginRight: '8px' }} />
                        {lastExecutionResult.error.type}
                    </div>
                    <div className="error-message">{lastExecutionResult.error.message}</div>
                    {teacherMode && (
                        <div className="error-hint">
                            💡 Check your syntax and make sure all variables are defined.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ChallengePanel;
