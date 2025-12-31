import React, { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';
import { useGameStore } from '../stores/gameStore';
import { runPythonCode, initPyodide } from '../lib/pyodide';
import { Play, RotateCcw, CheckCircle, Loader, ArrowRight, Rocket, Zap, Send, Copy, Table } from 'lucide-react';
import AITheoryPanel from './AITheoryPanel';


const EditorPanel: React.FC = () => {
    const {
        currentCode,
        setCurrentCode,
        resetLevel,
        levelCompleted,
        nextLevel,
        showingProject,
        showProject,
        acts,
        currentActId,
        currentLevelId,
        currentChallengeIndex,
        addXP,
        addMistake,
        currentCourse
    } = useGameStore();

    const [isExecuting, setIsExecuting] = useState(false);
    const [pyodideReady, setPyodideReady] = useState(false);
    const [pyodideLoading, setPyodideLoading] = useState(false);
    const [executionResult, setExecutionResult] = useState<{
        success: boolean;
        output: string;
        error?: string;
        timeMs: number;
    } | null>(null);
    const [challengeCompleted, setChallengeCompleted] = useState(false);

    // Excel-specific state
    const [excelAnswer, setExcelAnswer] = useState('');
    const [dataCopied, setDataCopied] = useState(false);

    const currentAct = acts.find(a => a.id === currentActId);
    const currentLevel = currentAct?.levels.find(l => l.id === currentLevelId);
    const currentChallenge = currentLevel?.challenges[currentChallengeIndex];
    const hasProject = !!currentLevel?.project;

    const isExcelMode = currentCourse === 'excel';
    const isAIMode = currentCourse === 'ai';

    // Pre-load Pyodide on mount (only for Python)
    useEffect(() => {
        if (currentCourse === 'python') {
            const loadPyodide = async () => {
                setPyodideLoading(true);
                try {
                    await initPyodide();
                    setPyodideReady(true);
                } catch (err) {
                    console.error('Failed to load Pyodide:', err);
                }
                setPyodideLoading(false);
            };
            loadPyodide();
        }
    }, [currentCourse]);

    // Reset state when challenge changes
    useEffect(() => {
        setExecutionResult(null);
        setChallengeCompleted(false);
        setExcelAnswer('');
        setDataCopied(false);
    }, [currentChallengeIndex, currentLevelId, currentCourse]);

    // Copy data to clipboard (Excel mode)
    const handleCopyData = async () => {
        try {
            await navigator.clipboard.writeText(currentCode);
            setDataCopied(true);
            setTimeout(() => setDataCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    // Check Excel answer
    const handleCheckAnswer = () => {
        const expectedAnswer = currentChallenge?.expectedOutput?.toString().trim();
        const userAnswer = excelAnswer.trim();

        if (!expectedAnswer) {
            setExecutionResult({
                success: false,
                output: '',
                error: 'No expected answer defined for this challenge.',
                timeMs: 0
            });
            return;
        }

        // Normalize answers for comparison
        const normalizedExpected = expectedAnswer.toLowerCase().replace(/[\s,]/g, '');
        const normalizedUser = userAnswer.toLowerCase().replace(/[\s,]/g, '');

        const isCorrect = normalizedUser === normalizedExpected;

        if (isCorrect) {
            setExecutionResult({
                success: true,
                output: `Correct! The answer is ${expectedAnswer}`,
                timeMs: 0
            });

            if (!challengeCompleted && !showingProject) {
                setChallengeCompleted(true);
                addXP(100);

                const isLastChallenge = currentChallengeIndex >= (currentLevel?.challenges.length || 1) - 1;
                if (isLastChallenge) {
                    useGameStore.setState({ levelCompleted: true });
                } else {
                    setTimeout(() => {
                        useGameStore.getState().setCurrentChallenge(currentChallengeIndex + 1);
                    }, 2000);
                }
            }
        } else {
            setExecutionResult({
                success: false,
                output: '',
                error: `Incorrect. Your answer: "${userAnswer}" | Try again!`,
                timeMs: 0
            });
            addMistake('WrongAnswer');
        }
    };

    const handleRunCode = async () => {
        if (!pyodideReady) {
            setPyodideLoading(true);
            try {
                await initPyodide();
                setPyodideReady(true);
            } catch (err) {
                setExecutionResult({
                    success: false,
                    output: '',
                    error: 'Failed to load Python engine. Please refresh the page.',
                    timeMs: 0
                });
                setPyodideLoading(false);
                return;
            }
            setPyodideLoading(false);
        }

        setIsExecuting(true);
        setExecutionResult(null);

        try {
            const result = await runPythonCode(currentCode);

            if (result.success) {
                const output = result.stdout || String(result.result || '');
                const expectedOutput = currentChallenge?.expectedOutput;

                const isCorrect = !expectedOutput ||
                    output.trim() === expectedOutput.trim() ||
                    output.includes(expectedOutput);

                if (isCorrect) {
                    setExecutionResult({
                        success: true,
                        output: output || 'Code executed successfully!',
                        timeMs: result.executionTimeMs
                    });

                    if (!challengeCompleted && !showingProject) {
                        setChallengeCompleted(true);
                        addXP(100);

                        const isLastChallenge = currentChallengeIndex >= (currentLevel?.challenges.length || 1) - 1;
                        if (isLastChallenge) {
                            useGameStore.setState({ levelCompleted: true });
                        } else {
                            setTimeout(() => {
                                useGameStore.getState().setCurrentChallenge(currentChallengeIndex + 1);
                            }, 2000);
                        }
                    }
                } else {
                    setExecutionResult({
                        success: false,
                        output: output,
                        error: `Output doesn't match expected: "${expectedOutput}"`,
                        timeMs: result.executionTimeMs
                    });
                }
            } else {
                const errorMatch = result.stderr.match(/(\w+Error):/);
                const errorType = errorMatch ? errorMatch[1] : 'Error';

                setExecutionResult({
                    success: false,
                    output: '',
                    error: result.stderr,
                    timeMs: result.executionTimeMs
                });

                addMistake(errorType);
            }
        } catch (err) {
            setExecutionResult({
                success: false,
                output: '',
                error: String(err),
                timeMs: 0
            });
        }

        setIsExecuting(false);
    };

    const handleReset = () => {
        resetLevel();
        setExecutionResult(null);
        setChallengeCompleted(false);
        setExcelAnswer('');
    };

    // ==========================================
    // AI Theory Mode - NEW DESIGN
    // ==========================================
    if (isAIMode) {
        return <AITheoryPanel onXPGain={(xp) => addXP(xp)} />;
    }

    // ==========================================
    // Excel Mode Render
    // ==========================================
    if (isExcelMode) {
        return (
            <div className="editor-panel excel-mode">
                <div className="editor-header">
                    <div className="editor-file">
                        <Table size={16} />
                        <span>Dataset</span>
                        {showingProject && (
                            <span className="project-badge">PROJECT</span>
                        )}
                    </div>
                    <div className="editor-actions">
                        <button className="btn btn-secondary" onClick={handleReset}>
                            <RotateCcw size={14} />
                            Reset
                        </button>
                        <button
                            className={`btn ${dataCopied ? 'btn-success' : 'btn-primary'}`}
                            onClick={handleCopyData}
                        >
                            <Copy size={14} />
                            {dataCopied ? 'Copied!' : 'Copy Data'}
                        </button>
                    </div>
                </div>

                {/* Data Display Area */}
                <div className="excel-data-container">
                    <div className="excel-instructions">
                        <p>📋 <strong>Copy this data</strong> and paste it into Excel. Solve the challenge, then enter your answer below.</p>
                    </div>
                    <pre className="excel-data">
                        {currentCode}
                    </pre>
                </div>

                {/* Answer Input */}
                <div className="excel-answer-panel">
                    <div className="answer-header">
                        <span>✏️</span>
                        <span>Your Answer</span>
                    </div>
                    <div className="answer-input-row">
                        <input
                            type="text"
                            className="answer-input"
                            placeholder="Enter your final answer (e.g., 1000, Carol, 4/10/2025)"
                            value={excelAnswer}
                            onChange={(e) => setExcelAnswer(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleCheckAnswer()}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={handleCheckAnswer}
                            disabled={!excelAnswer.trim()}
                        >
                            <Send size={14} />
                            Submit
                        </button>
                    </div>

                    {/* Result Display */}
                    <div className={`output-content ${executionResult?.success ? 'success' : executionResult?.error ? 'error' : ''}`}>
                        {executionResult ? (
                            executionResult.success ? (
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                        <CheckCircle size={16} color="var(--google-green)" />
                                        <span style={{ fontWeight: 600 }}>
                                            {executionResult.output}
                                        </span>
                                        {challengeCompleted && (
                                            <span className="xp-badge">+100 XP</span>
                                        )}
                                    </div>

                                    {levelCompleted && (
                                        <div className="level-complete-actions">
                                            {hasProject && !showingProject && (
                                                <button
                                                    className="btn btn-warning"
                                                    onClick={showProject}
                                                >
                                                    <Rocket size={14} />
                                                    Start Boss Project
                                                </button>
                                            )}
                                            <button
                                                className="btn btn-primary"
                                                onClick={nextLevel}
                                            >
                                                <ArrowRight size={14} />
                                                Next Level
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="error-message">
                                    {executionResult.error}
                                </div>
                            )
                        ) : (
                            <span style={{ color: 'var(--text-muted)' }}>
                                Paste the data into Excel, solve the challenge, then submit your answer above.
                            </span>
                        )}
                    </div>
                </div>

                <style>{`
                    .editor-panel.excel-mode {
                        display: flex;
                        flex-direction: column;
                    }
                    
                    .excel-data-container {
                        flex: 1;
                        background: white;
                        border-bottom: 1px solid var(--border-light);
                        overflow: auto;
                    }
                    
                    .excel-instructions {
                        background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
                        padding: 12px 16px;
                        border-bottom: 1px solid #a5d6a7;
                    }
                    
                    .excel-instructions p {
                        margin: 0;
                        font-size: 13px;
                        color: #2e7d32;
                    }
                    
                    .excel-data {
                        padding: 16px;
                        margin: 0;
                        font-family: var(--font-code);
                        font-size: 13px;
                        line-height: 1.5;
                        white-space: pre;
                        overflow-x: auto;
                    }
                    
                    .excel-answer-panel {
                        background: var(--bg-secondary);
                        border-top: 1px solid var(--border-light);
                        padding: 16px;
                    }
                    
                    .answer-header {
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        margin-bottom: 12px;
                        font-weight: 600;
                    }
                    
                    .answer-input-row {
                        display: flex;
                        gap: 12px;
                        margin-bottom: 12px;
                    }
                    
                    .answer-input {
                        flex: 1;
                        padding: 12px 16px;
                        border: 2px solid var(--border-light);
                        border-radius: 8px;
                        font-size: 14px;
                        transition: border-color 0.2s;
                    }
                    
                    .answer-input:focus {
                        outline: none;
                        border-color: var(--google-blue);
                    }
                    
                    .btn-success {
                        background: var(--google-green) !important;
                    }
                    
                    .xp-badge {
                        margin-left: auto;
                        background: var(--google-green);
                        color: white;
                        padding: 4px 12px;
                        border-radius: 4px;
                        font-size: 12px;
                        font-weight: 600;
                    }
                    
                    .level-complete-actions {
                        display: flex;
                        gap: 12px;
                        margin-top: 16px;
                        padding-top: 16px;
                        border-top: 1px solid var(--border-light);
                    }
                    
                    .error-message {
                        color: var(--google-red);
                        font-family: var(--font-code);
                    }
                `}</style>
            </div>
        );
    }

    // ==========================================
    // Python Mode Render (Default)
    // ==========================================
    return (
        <div className="editor-panel">
            <div className="editor-header">
                <div className="editor-file">
                    <span>📄</span>
                    <span>{showingProject ? 'project.py' : 'solution.py'}</span>
                    {showingProject && (
                        <span className="project-badge">PROJECT</span>
                    )}
                    {pyodideLoading && (
                        <span style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            marginLeft: '12px',
                            fontSize: '11px',
                            color: 'var(--text-muted)'
                        }}>
                            <Loader size={12} className="loading-spinner" />
                            Loading Python...
                        </span>
                    )}
                    {pyodideReady && !pyodideLoading && (
                        <span style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            marginLeft: '12px',
                            fontSize: '11px',
                            color: 'var(--google-green)'
                        }}>
                            <Zap size={12} />
                            Python Ready
                        </span>
                    )}
                </div>
                <div className="editor-actions">
                    <button className="btn btn-secondary" onClick={handleReset}>
                        <RotateCcw size={14} />
                        Reset
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={handleRunCode}
                        disabled={isExecuting || pyodideLoading}
                    >
                        {isExecuting ? (
                            <Loader size={14} className="loading-spinner" />
                        ) : (
                            <Play size={14} />
                        )}
                        {pyodideLoading ? 'Loading...' : 'Run Code'}
                    </button>
                </div>
            </div>

            <div className="editor-container">
                <Editor
                    height="100%"
                    defaultLanguage="python"
                    theme="vs"
                    value={currentCode}
                    onChange={(value) => setCurrentCode(value || '')}
                    options={{
                        fontSize: 14,
                        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        padding: { top: 16, bottom: 16 },
                        lineNumbers: 'on',
                        renderLineHighlight: 'all',
                        cursorBlinking: 'smooth',
                        smoothScrolling: true,
                        tabSize: 4,
                        insertSpaces: true,
                        wordWrap: 'on'
                    }}
                />
            </div>

            <div className="output-panel">
                <div className="output-header">
                    <span>⚡</span>
                    <span>Output</span>
                    {executionResult && (
                        <span style={{
                            marginLeft: 'auto',
                            fontSize: '11px',
                            color: 'var(--text-muted)'
                        }}>
                            {executionResult.timeMs.toFixed(0)}ms
                        </span>
                    )}
                </div>
                <div className={`output-content ${executionResult?.success ? 'success' : executionResult?.error ? 'error' : ''}`}>
                    {executionResult ? (
                        executionResult.success ? (
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                    <CheckCircle size={16} color="var(--google-green)" />
                                    <span style={{ fontWeight: 600, fontFamily: 'var(--font-code)' }}>
                                        {executionResult.output}
                                    </span>
                                    {challengeCompleted && (
                                        <span className="xp-badge">+100 XP</span>
                                    )}
                                </div>

                                {levelCompleted && (
                                    <div className="level-complete-actions">
                                        {hasProject && !showingProject && (
                                            <button
                                                className="btn btn-warning"
                                                onClick={showProject}
                                            >
                                                <Rocket size={14} />
                                                Start Project Challenge
                                            </button>
                                        )}
                                        <button
                                            className="btn btn-primary"
                                            onClick={nextLevel}
                                        >
                                            <ArrowRight size={14} />
                                            Next Level
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div style={{ fontFamily: 'var(--font-code)', whiteSpace: 'pre-wrap' }}>
                                {executionResult.error}
                            </div>
                        )
                    ) : (
                        <span style={{ color: 'var(--text-muted)' }}>
                            {pyodideLoading
                                ? '⏳ Loading Python engine (first load takes ~5 seconds)...'
                                : 'Press "Run Code" to execute your solution...'}
                        </span>
                    )}
                </div>
            </div>

            <style>{`
                .project-badge {
                    background: var(--google-yellow);
                    color: var(--text-primary);
                    padding: 2px 8px;
                    border-radius: 4px;
                    font-size: 11px;
                    font-weight: 600;
                    margin-left: 8px;
                }
                
                .xp-badge {
                    margin-left: auto;
                    background: var(--google-green);
                    color: white;
                    padding: 4px 12px;
                    border-radius: 4px;
                    font-size: 12px;
                    font-weight: 600;
                    animation: success-pop 0.3s ease;
                }
                
                .btn-warning {
                    background: var(--google-yellow) !important;
                    color: var(--text-primary) !important;
                }
                
                .level-complete-actions {
                    display: flex;
                    gap: 12px;
                    margin-top: 16px;
                    padding-top: 16px;
                    border-top: 1px solid var(--border-light);
                }
                
                @keyframes success-pop {
                    0% { transform: scale(0.8); opacity: 0; }
                    50% { transform: scale(1.1); }
                    100% { transform: scale(1); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default EditorPanel;
