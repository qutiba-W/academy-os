import React, { useState, useEffect, useCallback } from 'react';

const AnimatedMinimaxTree: React.FC = () => {
    const [step, setStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [nodeValues, setNodeValues] = useState<Map<string, number | null>>(new Map());

    // Tree structure: MAX at root, MIN children, MAX grandchildren, terminal values
    const terminalValues = [3, 17, 2, 12, 9, 1, 5, 6];

    const maxSteps = 12; // All backup steps

    const getNodeColor = (nodeType: 'max' | 'min' | 'terminal', isActive: boolean, hasValue: boolean) => {
        if (isActive) return '#fbbf24'; // Yellow - active
        if (nodeType === 'terminal') return '#e5e7eb';
        if (hasValue) return nodeType === 'max' ? '#3b82f6' : '#ef4444';
        return '#e5e7eb';
    };

    const animate = useCallback(() => {
        if (step >= maxSteps) {
            setIsPlaying(false);
            return;
        }

        const newValues = new Map(nodeValues);

        // Animation steps:
        // 0-7: Terminal values animate in
        // 8-11: MIN nodes calculate (pick minimum of children)
        // 12: MAX root calculates (pick maximum)

        if (step < 8) {
            // Show terminal value
            newValues.set(`t${step}`, terminalValues[step]);
        } else if (step === 8) {
            // MIN node 0: min(3, 17) = 3
            newValues.set('min0', 3);
        } else if (step === 9) {
            // MIN node 1: min(2, 12) = 2
            newValues.set('min1', 2);
        } else if (step === 10) {
            // MIN node 2: min(9, 1) = 1
            newValues.set('min2', 1);
        } else if (step === 11) {
            // MIN node 3: min(5, 6) = 5
            newValues.set('min3', 5);
        }

        setNodeValues(newValues);
        setStep(prev => prev + 1);
    }, [step, nodeValues, terminalValues]);

    useEffect(() => {
        if (isPlaying && step < maxSteps) {
            const timer = setTimeout(animate, 600);
            return () => clearTimeout(timer);
        } else if (step >= maxSteps && isPlaying) {
            // Final MAX calculation
            const newValues = new Map(nodeValues);
            newValues.set('max0', 3); // max(3, 2) = 3
            newValues.set('max1', 5); // max(1, 5) = 5
            newValues.set('root', 5); // max(3, 5) = 5
            setNodeValues(newValues);
            setIsPlaying(false);
        }
    }, [isPlaying, step, animate, nodeValues]);

    const handleReset = () => {
        setNodeValues(new Map());
        setStep(0);
        setIsPlaying(false);
    };

    const handlePlay = () => {
        if (step >= maxSteps) handleReset();
        setIsPlaying(true);
    };

    return (
        <div className="minimax-container">
            <div className="minimax-header">
                <h3>🎮 Minimax Algorithm</h3>
                <span className="step-counter">Step: {step} / {maxSteps + 3}</span>
            </div>

            <svg width="500" height="280" viewBox="0 0 500 280">
                {/* Level 0: Root (MAX) */}
                <g transform="translate(250, 30)">
                    <circle
                        r="24"
                        fill={nodeValues.has('root') ? '#3b82f6' : '#e5e7eb'}
                        stroke={step >= 12 ? '#f59e0b' : '#9ca3af'}
                        strokeWidth={step >= 12 ? 3 : 2}
                    />
                    <text y="5" textAnchor="middle" fill={nodeValues.has('root') ? 'white' : '#374151'} fontWeight="bold" fontSize="12">
                        MAX
                    </text>
                    {nodeValues.has('root') && (
                        <text y="45" textAnchor="middle" fill="#3b82f6" fontWeight="bold" fontSize="14">
                            ={nodeValues.get('root')}
                        </text>
                    )}
                </g>

                {/* Level 1: MAX nodes */}
                {[0, 1].map((i) => (
                    <g key={`max${i}`} transform={`translate(${150 + i * 200}, 90)`}>
                        <line x1="0" y1="-35" x2={i === 0 ? 100 : -100} y2="-35" stroke="#d1d5db" strokeWidth="2" />
                        <circle
                            r="22"
                            fill={nodeValues.has(`max${i}`) ? '#3b82f6' : '#e5e7eb'}
                            stroke="#9ca3af"
                            strokeWidth="2"
                        />
                        <text y="5" textAnchor="middle" fill={nodeValues.has(`max${i}`) ? 'white' : '#374151'} fontWeight="bold" fontSize="11">
                            MAX
                        </text>
                        {nodeValues.has(`max${i}`) && (
                            <text y="40" textAnchor="middle" fill="#3b82f6" fontWeight="bold" fontSize="13">
                                ={nodeValues.get(`max${i}`)}
                            </text>
                        )}
                    </g>
                ))}

                {/* Level 2: MIN nodes */}
                {[0, 1, 2, 3].map((i) => (
                    <g key={`min${i}`} transform={`translate(${75 + i * 115}, 160)`}>
                        <line x1="0" y1="-35" x2={i % 2 === 0 ? 75 : -75} y2="-35" stroke="#d1d5db" strokeWidth="2" />
                        <circle
                            r="20"
                            fill={nodeValues.has(`min${i}`) ? '#ef4444' : '#e5e7eb'}
                            stroke={step === 8 + i ? '#f59e0b' : '#9ca3af'}
                            strokeWidth={step === 8 + i ? 3 : 2}
                        />
                        <text y="5" textAnchor="middle" fill={nodeValues.has(`min${i}`) ? 'white' : '#374151'} fontWeight="bold" fontSize="10">
                            MIN
                        </text>
                        {nodeValues.has(`min${i}`) && (
                            <text y="38" textAnchor="middle" fill="#ef4444" fontWeight="bold" fontSize="12">
                                ={nodeValues.get(`min${i}`)}
                            </text>
                        )}
                    </g>
                ))}

                {/* Level 3: Terminal nodes */}
                {terminalValues.map((val, i) => (
                    <g key={`t${i}`} transform={`translate(${45 + i * 60}, 230)`}>
                        <line x1="0" y1="-25" x2={30 * (i % 2 === 0 ? 1 : -1)} y2="-45" stroke="#d1d5db" strokeWidth="2" />
                        <rect
                            x="-18"
                            y="-15"
                            width="36"
                            height="30"
                            rx="4"
                            fill={nodeValues.has(`t${i}`) ? '#10b981' : '#e5e7eb'}
                            stroke={step === i ? '#f59e0b' : '#9ca3af'}
                            strokeWidth={step === i ? 3 : 2}
                        />
                        <text y="5" textAnchor="middle" fill={nodeValues.has(`t${i}`) ? 'white' : '#374151'} fontWeight="bold" fontSize="13">
                            {nodeValues.has(`t${i}`) ? val : '?'}
                        </text>
                    </g>
                ))}
            </svg>

            <div className="minimax-legend">
                <span className="legend-item"><span className="legend-box max"></span> MAX (Blue)</span>
                <span className="legend-item"><span className="legend-box min"></span> MIN (Red)</span>
                <span className="legend-item"><span className="legend-box terminal"></span> Terminal</span>
            </div>

            <div className="minimax-controls">
                <button onClick={handlePlay} disabled={isPlaying} className="play-btn">
                    ▶️ Play
                </button>
                <button onClick={handleReset} className="reset-btn">
                    🔄 Reset
                </button>
            </div>

            <style>{`
                .minimax-container {
                    background: white;
                    border-radius: 12px;
                    padding: 16px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                
                .minimax-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 8px;
                }
                
                .minimax-header h3 {
                    margin: 0;
                    font-size: 16px;
                    color: #1f2937;
                }
                
                .minimax-legend {
                    display: flex;
                    gap: 16px;
                    justify-content: center;
                    margin-bottom: 12px;
                }
                
                .legend-item {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 12px;
                    color: #6b7280;
                }
                
                .legend-box {
                    width: 14px;
                    height: 14px;
                    border-radius: 4px;
                }
                
                .legend-box.max { background: #3b82f6; }
                .legend-box.min { background: #ef4444; }
                .legend-box.terminal { background: #10b981; }
                
                .minimax-controls {
                    display: flex;
                    gap: 8px;
                    justify-content: center;
                }
                
                .minimax-controls button {
                    padding: 8px 20px;
                    border: none;
                    border-radius: 8px;
                    font-size: 13px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                
                .play-btn { background: #10b981; color: white; }
                .play-btn:hover:not(:disabled) { background: #059669; }
                .reset-btn { background: #6b7280; color: white; }
                .reset-btn:hover { background: #4b5563; }
                
                .minimax-controls button:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
            `}</style>
        </div>
    );
};

export default AnimatedMinimaxTree;
