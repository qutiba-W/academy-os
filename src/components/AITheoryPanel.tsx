import React, { useState } from 'react';
import { AI_CURRICULUM } from '../stores/aiCurriculumNew';
import { BookOpen, Brain, Target, CheckCircle, ChevronRight, Lightbulb, Eye } from 'lucide-react';

// Import visualization components
import AnimatedSearchTree from './AnimatedSearchTree';
import AnimatedPathfinding from './AnimatedPathfinding';
import AnimatedMinimaxTree from './AnimatedMinimaxTree';

interface AITheoryPanelProps {
    onXPGain?: (xp: number) => void;
}

const AITheoryPanel: React.FC<AITheoryPanelProps> = ({ onXPGain }) => {
    const [activeWeek, setActiveWeek] = useState<string>('week-2');
    const [activeTab, setActiveTab] = useState<'learn' | 'practice' | 'visualize'>('learn');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [showHint, setShowHint] = useState(false);
    const [showAnswer, setShowAnswer] = useState(false);
    const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set());

    const currentWeek = AI_CURRICULUM.find(w => w.id === activeWeek) || AI_CURRICULUM[0];
    const currentQuestion = currentWeek?.questions[currentQuestionIndex];

    const handleCheckAnswer = () => {
        if (!currentQuestion) return;

        // Simple check - user gets credit for attempting
        if (userAnswer.trim().length > 10) {
            setAnsweredQuestions(prev => new Set([...prev, currentQuestion.id]));
            onXPGain?.(25);
        }
        setShowAnswer(true);
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex < currentWeek.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setUserAnswer('');
            setShowHint(false);
            setShowAnswer(false);
        }
    };

    const renderVisualization = () => {
        switch (currentWeek.visualization) {
            case 'AnimatedSearchTree':
                return <AnimatedSearchTree algorithm="bfs" />;
            case 'AnimatedPathfinding':
                return <AnimatedPathfinding />;
            case 'AnimatedMinimaxTree':
                return <AnimatedMinimaxTree />;
            default:
                return (
                    <div className="no-viz-placeholder">
                        <Brain size={48} />
                        <p>No visualization available for this topic</p>
                        <p className="sub">Check back soon!</p>
                    </div>
                );
        }
    };

    return (
        <div className="ai-theory-panel">
            {/* Week Navigation */}
            <div className="week-nav">
                {AI_CURRICULUM.map(week => (
                    <button
                        key={week.id}
                        className={`week-tab ${activeWeek === week.id ? 'active' : ''}`}
                        onClick={() => {
                            setActiveWeek(week.id);
                            setCurrentQuestionIndex(0);
                            setUserAnswer('');
                            setShowHint(false);
                            setShowAnswer(false);
                        }}
                    >
                        <span className="week-icon">{week.icon}</span>
                        <span className="week-label">{week.title.split(':')[0]}</span>
                    </button>
                ))}
            </div>

            {/* Sub-tabs */}
            <div className="sub-tabs">
                <button
                    className={`sub-tab ${activeTab === 'learn' ? 'active' : ''}`}
                    onClick={() => setActiveTab('learn')}
                >
                    <BookOpen size={16} />
                    Learn
                </button>
                <button
                    className={`sub-tab ${activeTab === 'practice' ? 'active' : ''}`}
                    onClick={() => setActiveTab('practice')}
                >
                    <Target size={16} />
                    Practice ({currentWeek.questions.length})
                </button>
                {currentWeek.visualization && (
                    <button
                        className={`sub-tab ${activeTab === 'visualize' ? 'active' : ''}`}
                        onClick={() => setActiveTab('visualize')}
                    >
                        <Eye size={16} />
                        Visualize
                    </button>
                )}
            </div>

            {/* Content Area */}
            <div className="content-area">
                {/* LEARN TAB */}
                {activeTab === 'learn' && (
                    <div className="learn-content">
                        <div className="topic-header">
                            <span className="topic-icon">{currentWeek.icon}</span>
                            <h2>{currentWeek.title}</h2>
                        </div>

                        <div className="concepts-grid">
                            {currentWeek.concepts.map((concept, idx) => (
                                <div key={idx} className="concept-card">
                                    <h3 className="concept-term">{concept.term}</h3>
                                    <p className="concept-def">{concept.definition}</p>
                                    {concept.formula && (
                                        <div className="concept-formula">
                                            <code>{concept.formula}</code>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* PRACTICE TAB */}
                {activeTab === 'practice' && currentQuestion && (
                    <div className="practice-content">
                        <div className="question-progress">
                            {currentWeek.questions.map((q, idx) => (
                                <div
                                    key={q.id}
                                    className={`progress-dot ${idx === currentQuestionIndex ? 'active' : ''
                                        } ${answeredQuestions.has(q.id) ? 'completed' : ''}`}
                                />
                            ))}
                        </div>

                        <div className="question-card">
                            <div className="question-header">
                                <span className={`difficulty ${currentQuestion.difficulty}`}>
                                    {currentQuestion.difficulty.toUpperCase()}
                                </span>
                                <span className="q-number">
                                    Q{currentQuestionIndex + 1} of {currentWeek.questions.length}
                                </span>
                            </div>

                            <h3 className="question-text">{currentQuestion.question}</h3>

                            <textarea
                                className="answer-input"
                                placeholder="Type your answer here..."
                                value={userAnswer}
                                onChange={(e) => setUserAnswer(e.target.value)}
                                disabled={showAnswer}
                            />

                            <div className="question-actions">
                                <button
                                    className="hint-btn"
                                    onClick={() => setShowHint(!showHint)}
                                >
                                    <Lightbulb size={16} />
                                    {showHint ? 'Hide Hint' : 'Show Hint'}
                                </button>

                                {!showAnswer ? (
                                    <button
                                        className="check-btn"
                                        onClick={handleCheckAnswer}
                                        disabled={userAnswer.trim().length < 5}
                                    >
                                        <CheckCircle size={16} />
                                        Check Answer
                                    </button>
                                ) : (
                                    <button
                                        className="next-btn"
                                        onClick={handleNextQuestion}
                                        disabled={currentQuestionIndex >= currentWeek.questions.length - 1}
                                    >
                                        Next Question
                                        <ChevronRight size={16} />
                                    </button>
                                )}
                            </div>

                            {showHint && (
                                <div className="hint-box">
                                    <Lightbulb size={16} />
                                    <span>{currentQuestion.hint}</span>
                                </div>
                            )}

                            {showAnswer && (
                                <div className="answer-reveal">
                                    <h4>✓ Model Answer:</h4>
                                    <p>{currentQuestion.answer}</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* VISUALIZE TAB */}
                {activeTab === 'visualize' && (
                    <div className="visualize-content">
                        <div className="viz-header">
                            <span>{currentWeek.icon}</span>
                            <h3>{currentWeek.title} - Interactive Visualization</h3>
                        </div>
                        <div className="viz-container">
                            {renderVisualization()}
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .ai-theory-panel {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    overflow: hidden;
                    background: #f8fafc;
                    font-family: 'Inter', -apple-system, sans-serif;
                }

                .week-nav {
                    display: flex;
                    gap: 4px;
                    padding: 12px 16px;
                    background: white;
                    border-bottom: 1px solid #e5e7eb;
                    overflow-x: auto;
                }

                .week-tab {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 8px 14px;
                    border: none;
                    background: #f3f4f6;
                    border-radius: 8px;
                    font-size: 12px;
                    font-weight: 600;
                    color: #6b7280;
                    cursor: pointer;
                    transition: all 0.2s;
                    white-space: nowrap;
                }

                .week-tab:hover {
                    background: #e5e7eb;
                    color: #374151;
                }

                .week-tab.active {
                    background: #3b82f6;
                    color: white;
                }

                .week-icon {
                    font-size: 14px;
                }

                .sub-tabs {
                    display: flex;
                    gap: 8px;
                    padding: 12px 16px;
                    background: white;
                    border-bottom: 1px solid #e5e7eb;
                }

                .sub-tab {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 10px 18px;
                    border: 2px solid #e5e7eb;
                    background: white;
                    border-radius: 10px;
                    font-size: 13px;
                    font-weight: 600;
                    color: #6b7280;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .sub-tab:hover {
                    border-color: #93c5fd;
                    color: #3b82f6;
                }

                .sub-tab.active {
                    background: #3b82f6;
                    border-color: #3b82f6;
                    color: white;
                }

                .content-area {
                    flex: 1 1 0;
                    min-height: 0;
                    overflow-y: auto;
                    padding: 20px;
                }

                /* LEARN TAB */
                .topic-header {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 20px;
                }

                .topic-icon {
                    font-size: 28px;
                }

                .topic-header h2 {
                    font-size: 22px;
                    font-weight: 700;
                    color: #1f2937;
                    margin: 0;
                }

                .concepts-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 16px;
                }

                .concept-card {
                    background: white;
                    border-radius: 12px;
                    padding: 18px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
                    border-left: 4px solid #3b82f6;
                    transition: transform 0.2s, box-shadow 0.2s;
                }

                .concept-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 16px rgba(0,0,0,0.1);
                }

                .concept-term {
                    font-size: 16px;
                    font-weight: 700;
                    color: #1e40af;
                    margin: 0 0 8px 0;
                }

                .concept-def {
                    font-size: 14px;
                    color: #4b5563;
                    line-height: 1.6;
                    margin: 0;
                }

                .concept-formula {
                    margin-top: 12px;
                    padding: 10px 14px;
                    background: linear-gradient(135deg, #eff6ff, #dbeafe);
                    border-radius: 8px;
                }

                .concept-formula code {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 14px;
                    color: #1e40af;
                    font-weight: 600;
                }

                /* PRACTICE TAB */
                .question-progress {
                    display: flex;
                    gap: 8px;
                    justify-content: center;
                    margin-bottom: 20px;
                }

                .progress-dot {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background: #e5e7eb;
                    transition: all 0.2s;
                }

                .progress-dot.active {
                    background: #3b82f6;
                    transform: scale(1.3);
                }

                .progress-dot.completed {
                    background: #10b981;
                }

                .question-card {
                    background: white;
                    border-radius: 16px;
                    padding: 24px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
                    max-width: 700px;
                    margin: 0 auto;
                }

                .question-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 16px;
                }

                .difficulty {
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 11px;
                    font-weight: 700;
                }

                .difficulty.easy { background: #d1fae5; color: #059669; }
                .difficulty.medium { background: #fef3c7; color: #d97706; }
                .difficulty.hard { background: #fee2e2; color: #dc2626; }

                .q-number {
                    font-size: 13px;
                    color: #6b7280;
                }

                .question-text {
                    font-size: 18px;
                    font-weight: 600;
                    color: #1f2937;
                    line-height: 1.5;
                    margin: 0 0 20px 0;
                }

                .answer-input {
                    width: 100%;
                    min-height: 120px;
                    padding: 16px;
                    border: 2px solid #e5e7eb;
                    border-radius: 12px;
                    font-size: 15px;
                    font-family: inherit;
                    resize: vertical;
                    transition: border-color 0.2s;
                }

                .answer-input:focus {
                    outline: none;
                    border-color: #3b82f6;
                }

                .answer-input:disabled {
                    background: #f9fafb;
                }

                .question-actions {
                    display: flex;
                    gap: 12px;
                    margin-top: 16px;
                }

                .hint-btn, .check-btn, .next-btn {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 12px 20px;
                    border: none;
                    border-radius: 10px;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .hint-btn {
                    background: #fef3c7;
                    color: #92400e;
                }

                .hint-btn:hover {
                    background: #fde68a;
                }

                .check-btn {
                    background: #3b82f6;
                    color: white;
                    margin-left: auto;
                }

                .check-btn:hover:not(:disabled) {
                    background: #2563eb;
                }

                .check-btn:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .next-btn {
                    background: #10b981;
                    color: white;
                    margin-left: auto;
                }

                .next-btn:hover:not(:disabled) {
                    background: #059669;
                }

                .hint-box {
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    margin-top: 16px;
                    padding: 14px 18px;
                    background: #fef9c3;
                    border-radius: 10px;
                    border-left: 4px solid #eab308;
                    color: #854d0e;
                    font-size: 14px;
                }

                .answer-reveal {
                    margin-top: 16px;
                    padding: 18px;
                    background: #ecfdf5;
                    border-radius: 12px;
                    border-left: 4px solid #10b981;
                }

                .answer-reveal h4 {
                    color: #059669;
                    font-size: 14px;
                    margin: 0 0 8px 0;
                }

                .answer-reveal p {
                    color: #065f46;
                    font-size: 15px;
                    line-height: 1.6;
                    margin: 0;
                }

                /* VISUALIZE TAB */
                .viz-header {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 16px;
                }

                .viz-header span {
                    font-size: 24px;
                }

                .viz-header h3 {
                    font-size: 18px;
                    color: #1f2937;
                    margin: 0;
                }

                .viz-container {
                    max-width: 600px;
                }

                .no-viz-placeholder {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 60px 20px;
                    color: #9ca3af;
                    text-align: center;
                }

                .no-viz-placeholder p {
                    margin: 12px 0 0 0;
                    font-size: 16px;
                }

                .no-viz-placeholder .sub {
                    font-size: 13px;
                    margin-top: 4px;
                }
            `}</style>
        </div>
    );
};

export default AITheoryPanel;
