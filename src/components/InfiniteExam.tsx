import React, { useState, useEffect, useCallback } from 'react';
import { Timer, Zap, Trophy, RotateCcw, CheckCircle, XCircle } from 'lucide-react';

// Question templates for procedural generation
interface QuestionTemplate {
    type: string;
    generate: () => { question: string; answer: string | number; hint: string };
}

const QUESTION_TEMPLATES: QuestionTemplate[] = [
    // Tree Nodes Calculation
    {
        type: 'tree_nodes',
        generate: () => {
            const b = Math.floor(Math.random() * 4) + 2; // 2-5
            const d = Math.floor(Math.random() * 4) + 3; // 3-6
            const answer = Math.pow(b, d);
            return {
                question: `A tree has branching factor ${b} and depth ${d}. How many nodes at the deepest level?`,
                answer: answer,
                hint: `Formula: b^d = ${b}^${d}`
            };
        }
    },
    // BFS Space Complexity
    {
        type: 'bfs_complexity',
        generate: () => {
            const b = Math.floor(Math.random() * 4) + 2;
            const d = Math.floor(Math.random() * 3) + 2;
            return {
                question: `BFS with branching factor b=${b} and depth d=${d}. What is the space complexity? (Answer: O(b^d) as a number)`,
                answer: Math.pow(b, d),
                hint: 'BFS space = O(b^d)'
            };
        }
    },
    // IDS Total Nodes
    {
        type: 'ids_nodes',
        generate: () => {
            const d = Math.floor(Math.random() * 3) + 2; // 2-4
            // IDS expands: (d+1)*1 + d*b + (d-1)*b^2 + ... 
            const b = 2;
            let total = 0;
            for (let i = 0; i <= d; i++) {
                total += (i + 1) * Math.pow(b, d - i);
            }
            return {
                question: `Iterative Deepening with b=2 and target depth ${d}. If we count ALL expanded nodes across all iterations, how many total?`,
                answer: total,
                hint: 'Sum nodes expanded at each depth limit'
            };
        }
    },
    // A* Evaluation
    {
        type: 'astar_eval',
        generate: () => {
            const g = Math.floor(Math.random() * 10) + 5; // 5-14
            const h = Math.floor(Math.random() * 10) + 3; // 3-12
            return {
                question: `A* search: Node has g(n)=${g} and h(n)=${h}. What is f(n)?`,
                answer: g + h,
                hint: 'f(n) = g(n) + h(n)'
            };
        }
    },
    // Admissibility Check
    {
        type: 'admissible',
        generate: () => {
            const trueDistance = Math.floor(Math.random() * 20) + 10;
            const isAdmissible = Math.random() > 0.5;
            const heuristic = isAdmissible
                ? trueDistance - Math.floor(Math.random() * 5) - 1
                : trueDistance + Math.floor(Math.random() * 5) + 1;
            return {
                question: `True distance to goal = ${trueDistance}. Heuristic estimates ${heuristic}. Is it admissible? (Yes/No)`,
                answer: isAdmissible ? 'Yes' : 'No',
                hint: 'Admissible = never overestimates'
            };
        }
    },
    // Minimax Value
    {
        type: 'minimax',
        generate: () => {
            const values = [
                Math.floor(Math.random() * 10) + 1,
                Math.floor(Math.random() * 10) + 1,
                Math.floor(Math.random() * 10) + 1,
                Math.floor(Math.random() * 10) + 1
            ];
            // Max at root, min at depth 1
            const left = Math.min(values[0], values[1]);
            const right = Math.min(values[2], values[3]);
            const answer = Math.max(left, right);
            return {
                question: `Minimax tree: Root is MAX. Leaves are [${values.join(', ')}] (left pair, right pair). What is the root value?`,
                answer: answer,
                hint: 'MAX picks larger, MIN picks smaller'
            };
        }
    },
    // Probability Calculation
    {
        type: 'probability',
        generate: () => {
            const total = Math.floor(Math.random() * 50) + 50; // 50-99
            const failures = Math.floor(Math.random() * 15) + 1; // 1-15
            const percentage = Math.round((failures / total) * 100);
            return {
                question: `${failures} failures out of ${total} simulations. What is the failure rate as a whole number percentage?`,
                answer: percentage,
                hint: 'failures / total × 100'
            };
        }
    },
    // CSP Constraint Count
    {
        type: 'csp_constraints',
        generate: () => {
            const vars = Math.floor(Math.random() * 4) + 3; // 3-6 variables
            // All-diff constraint means C(n,2) binary constraints
            const constraints = (vars * (vars - 1)) / 2;
            return {
                question: `CSP with ${vars} variables and an all-different constraint. How many binary constraints does this create?`,
                answer: constraints,
                hint: 'Each pair of variables needs a constraint: C(n,2)'
            };
        }
    }
];

interface InfiniteExamProps {
    onComplete?: (score: number, streak: number) => void;
}

const InfiniteExam: React.FC<InfiniteExamProps> = ({ onComplete }) => {
    const [currentQuestion, setCurrentQuestion] = useState<ReturnType<QuestionTemplate['generate']> | null>(null);
    const [userAnswer, setUserAnswer] = useState('');
    const [streak, setStreak] = useState(0);
    const [bestStreak, setBestStreak] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [isRunning, setIsRunning] = useState(false);
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
    const [showHint, setShowHint] = useState(false);
    const [totalAnswered, setTotalAnswered] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);

    // Generate new question
    const generateQuestion = useCallback(() => {
        const template = QUESTION_TEMPLATES[Math.floor(Math.random() * QUESTION_TEMPLATES.length)];
        setCurrentQuestion(template.generate());
        setUserAnswer('');
        setFeedback(null);
        setShowHint(false);
    }, []);

    // Start exam
    const startExam = () => {
        setIsRunning(true);
        setTimeLeft(60);
        setStreak(0);
        setTotalAnswered(0);
        setCorrectCount(0);
        generateQuestion();
    };

    // Timer countdown
    useEffect(() => {
        if (!isRunning || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setIsRunning(false);
                    onComplete?.(correctCount, bestStreak);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isRunning, timeLeft, correctCount, bestStreak, onComplete]);

    // Check answer
    const checkAnswer = () => {
        if (!currentQuestion || !userAnswer.trim()) return;

        const expected = String(currentQuestion.answer).toLowerCase().trim();
        const given = userAnswer.toLowerCase().trim();

        const isCorrect = expected === given;

        setFeedback(isCorrect ? 'correct' : 'wrong');
        setTotalAnswered(prev => prev + 1);

        if (isCorrect) {
            setCorrectCount(prev => prev + 1);
            const newStreak = streak + 1;
            setStreak(newStreak);
            setBestStreak(Math.max(bestStreak, newStreak));

            // Bonus time for correct answers
            setTimeLeft(prev => Math.min(prev + 5, 90));

            setTimeout(() => {
                generateQuestion();
            }, 800);
        } else {
            setStreak(0);
            setTimeout(() => {
                setFeedback(null);
            }, 1500);
        }
    };

    const resetExam = () => {
        setIsRunning(false);
        setTimeLeft(60);
        setStreak(0);
        setCurrentQuestion(null);
        setUserAnswer('');
        setFeedback(null);
        setTotalAnswered(0);
        setCorrectCount(0);
    };

    return (
        <div className="infinite-exam">
            {/* Header Stats */}
            <div className="exam-header">
                <div className="stat-card timer">
                    <Timer size={20} />
                    <span className={timeLeft <= 10 ? 'danger' : ''}>{timeLeft}s</span>
                </div>
                <div className="stat-card streak">
                    <Zap size={20} />
                    <span>Streak: {streak}</span>
                </div>
                <div className="stat-card best">
                    <Trophy size={20} />
                    <span>Best: {bestStreak}</span>
                </div>
                <div className="stat-card score">
                    <CheckCircle size={20} />
                    <span>{correctCount}/{totalAnswered}</span>
                </div>
            </div>

            {/* Main Content */}
            <div className="exam-content">
                {!isRunning && !currentQuestion ? (
                    <div className="start-screen">
                        <h2>🧠 Infinite Exam Mode</h2>
                        <p>Answer as many AI theory questions as you can!</p>
                        <ul>
                            <li>⏱️ 60 seconds on the clock</li>
                            <li>✅ +5 seconds for each correct answer</li>
                            <li>🔥 Build your streak!</li>
                            <li>📚 Topics: Search, Heuristics, CSP, Minimax</li>
                        </ul>
                        <button className="start-btn" onClick={startExam}>
                            <Play size={20} /> Start Exam
                        </button>
                    </div>
                ) : !isRunning && timeLeft === 0 ? (
                    <div className="results-screen">
                        <h2>⏰ Time's Up!</h2>
                        <div className="final-stats">
                            <div className="final-stat">
                                <span className="stat-value">{correctCount}</span>
                                <span className="stat-label">Correct</span>
                            </div>
                            <div className="final-stat">
                                <span className="stat-value">{bestStreak}</span>
                                <span className="stat-label">Best Streak</span>
                            </div>
                            <div className="final-stat">
                                <span className="stat-value">
                                    {totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0}%
                                </span>
                                <span className="stat-label">Accuracy</span>
                            </div>
                        </div>
                        <button className="start-btn" onClick={startExam}>
                            <RotateCcw size={20} /> Try Again
                        </button>
                    </div>
                ) : currentQuestion ? (
                    <div className="question-area">
                        <div className="question-box">
                            <div className="question-text">{currentQuestion.question}</div>

                            {showHint && (
                                <div className="hint-box">
                                    💡 {currentQuestion.hint}
                                </div>
                            )}
                        </div>

                        <div className="answer-area">
                            <input
                                type="text"
                                value={userAnswer}
                                onChange={(e) => setUserAnswer(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
                                placeholder="Your answer..."
                                className={feedback ? feedback : ''}
                                autoFocus
                            />
                            <button className="submit-btn" onClick={checkAnswer}>
                                Submit
                            </button>
                        </div>

                        {!showHint && !feedback && (
                            <button className="hint-btn" onClick={() => setShowHint(true)}>
                                Need a hint?
                            </button>
                        )}

                        {feedback && (
                            <div className={`feedback ${feedback}`}>
                                {feedback === 'correct' ? (
                                    <><CheckCircle size={20} /> Correct! +5 seconds</>
                                ) : (
                                    <><XCircle size={20} /> Try again! Answer: {currentQuestion.answer}</>
                                )}
                            </div>
                        )}
                    </div>
                ) : null}
            </div>

            <style>{`
                .infinite-exam {
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                
                .exam-header {
                    display: flex;
                    gap: 12px;
                    padding: 16px;
                    background: linear-gradient(135deg, #1a73e8, #4285f4);
                    flex-wrap: wrap;
                }
                
                .stat-card {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 8px 16px;
                    background: rgba(255,255,255,0.2);
                    border-radius: 8px;
                    color: white;
                    font-weight: 600;
                }
                
                .stat-card.timer { background: rgba(255,255,255,0.25); }
                .stat-card .danger { color: #ff6b6b; animation: pulse 0.5s infinite; }
                
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
                
                .exam-content {
                    padding: 24px;
                    min-height: 300px;
                }
                
                .start-screen, .results-screen {
                    text-align: center;
                }
                
                .start-screen h2, .results-screen h2 {
                    font-size: 24px;
                    color: #1a73e8;
                    margin-bottom: 12px;
                }
                
                .start-screen ul {
                    text-align: left;
                    display: inline-block;
                    margin: 16px 0;
                }
                
                .start-screen li {
                    margin: 8px 0;
                    font-size: 15px;
                    color: #5f6368;
                }
                
                .start-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 14px 28px;
                    background: #1a73e8;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    margin-top: 16px;
                }
                
                .start-btn:hover {
                    background: #1557b0;
                }
                
                .final-stats {
                    display: flex;
                    justify-content: center;
                    gap: 32px;
                    margin: 24px 0;
                }
                
                .final-stat {
                    text-align: center;
                }
                
                .stat-value {
                    display: block;
                    font-size: 36px;
                    font-weight: 700;
                    color: #1a73e8;
                }
                
                .stat-label {
                    color: #5f6368;
                    font-size: 14px;
                }
                
                .question-area {
                    max-width: 600px;
                    margin: 0 auto;
                }
                
                .question-box {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 12px;
                    margin-bottom: 20px;
                }
                
                .question-text {
                    font-size: 17px;
                    line-height: 1.6;
                    color: #202124;
                }
                
                .hint-box {
                    margin-top: 12px;
                    padding: 12px;
                    background: #e8f0fe;
                    border-radius: 8px;
                    color: #1a73e8;
                    font-size: 14px;
                }
                
                .answer-area {
                    display: flex;
                    gap: 12px;
                }
                
                .answer-area input {
                    flex: 1;
                    padding: 14px 18px;
                    font-size: 16px;
                    border: 2px solid #e8eaed;
                    border-radius: 8px;
                    outline: none;
                    transition: all 0.2s;
                }
                
                .answer-area input:focus {
                    border-color: #1a73e8;
                }
                
                .answer-area input.correct {
                    border-color: #34a853;
                    background: #e8f5e9;
                }
                
                .answer-area input.wrong {
                    border-color: #d93025;
                    background: #ffebee;
                }
                
                .submit-btn {
                    padding: 14px 24px;
                    background: #1a73e8;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-size: 15px;
                    font-weight: 600;
                    cursor: pointer;
                }
                
                .hint-btn {
                    display: block;
                    margin: 16px auto 0;
                    padding: 8px 16px;
                    background: none;
                    border: 1px solid #e8eaed;
                    border-radius: 6px;
                    color: #5f6368;
                    font-size: 13px;
                    cursor: pointer;
                }
                
                .feedback {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    margin-top: 16px;
                    padding: 12px;
                    border-radius: 8px;
                    font-weight: 600;
                }
                
                .feedback.correct {
                    background: #e8f5e9;
                    color: #1b5e20;
                }
                
                .feedback.wrong {
                    background: #ffebee;
                    color: #c62828;
                }
            `}</style>
        </div>
    );
};

// Play icon component (inline)
const Play: React.FC<{ size?: number }> = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <polygon points="5,3 19,12 5,21" />
    </svg>
);

export default InfiniteExam;
