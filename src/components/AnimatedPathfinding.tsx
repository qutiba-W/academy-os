import React, { useState, useEffect, useCallback } from 'react';

interface Cell {
    row: number;
    col: number;
    isWall: boolean;
    isStart: boolean;
    isGoal: boolean;
    isPath: boolean;
    isVisited: boolean;
    isCurrent: boolean;
    f?: number;
    g?: number;
    h?: number;
}

const AnimatedPathfinding: React.FC = () => {
    const ROWS = 8;
    const COLS = 10;
    const START = { row: 1, col: 1 };
    const GOAL = { row: 6, col: 8 };

    const [grid, setGrid] = useState<Cell[][]>([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [step, setStep] = useState(0);
    const [algorithm, setAlgorithm] = useState<'astar' | 'dijkstra'>('astar');

    // Initialize grid
    useEffect(() => {
        const newGrid: Cell[][] = [];
        const walls = new Set(['2-3', '2-4', '2-5', '3-5', '4-5', '5-5', '4-2', '5-2', '5-3']);

        for (let r = 0; r < ROWS; r++) {
            const row: Cell[] = [];
            for (let c = 0; c < COLS; c++) {
                row.push({
                    row: r,
                    col: c,
                    isWall: walls.has(`${r}-${c}`),
                    isStart: r === START.row && c === START.col,
                    isGoal: r === GOAL.row && c === GOAL.col,
                    isPath: false,
                    isVisited: false,
                    isCurrent: false,
                });
            }
            newGrid.push(row);
        }
        setGrid(newGrid);
    }, []);

    // Pre-computed A* path for demo
    const astarPath = [
        { row: 1, col: 1, g: 0, h: 12 },
        { row: 1, col: 2, g: 1, h: 11 },
        { row: 2, col: 2, g: 2, h: 10 },
        { row: 3, col: 2, g: 3, h: 9 },
        { row: 3, col: 3, g: 4, h: 8 },
        { row: 3, col: 4, g: 5, h: 7 },
        { row: 4, col: 4, g: 6, h: 6 },
        { row: 5, col: 4, g: 7, h: 5 },
        { row: 6, col: 4, g: 8, h: 4 },
        { row: 6, col: 5, g: 9, h: 3 },
        { row: 6, col: 6, g: 10, h: 2 },
        { row: 6, col: 7, g: 11, h: 1 },
        { row: 6, col: 8, g: 12, h: 0 },
    ];

    const animate = useCallback(() => {
        if (step >= astarPath.length) {
            setIsPlaying(false);
            return;
        }

        setGrid(prevGrid => {
            const newGrid = prevGrid.map(row => row.map(cell => ({
                ...cell,
                isCurrent: false,
            })));

            const current = astarPath[step];
            newGrid[current.row][current.col] = {
                ...newGrid[current.row][current.col],
                isVisited: true,
                isCurrent: true,
                g: current.g,
                h: current.h,
                f: current.g + current.h,
            };

            // Mark path
            if (step === astarPath.length - 1) {
                astarPath.forEach(p => {
                    newGrid[p.row][p.col].isPath = true;
                });
            }

            return newGrid;
        });

        setStep(prev => prev + 1);
    }, [step, astarPath]);

    useEffect(() => {
        if (isPlaying && step < astarPath.length) {
            const timer = setTimeout(animate, 300);
            return () => clearTimeout(timer);
        }
    }, [isPlaying, step, animate, astarPath.length]);

    const handleReset = () => {
        setStep(0);
        setIsPlaying(false);
        setGrid(prevGrid => prevGrid.map(row => row.map(cell => ({
            ...cell,
            isVisited: false,
            isCurrent: false,
            isPath: false,
            f: undefined,
            g: undefined,
            h: undefined,
        }))));
    };

    const getCellColor = (cell: Cell) => {
        if (cell.isGoal) return '#ef4444';
        if (cell.isStart) return '#10b981';
        if (cell.isWall) return '#374151';
        if (cell.isCurrent) return '#fbbf24';
        if (cell.isPath) return '#8b5cf6';
        if (cell.isVisited) return '#93c5fd';
        return '#f3f4f6';
    };

    return (
        <div className="pathfinding-container">
            <div className="pathfinding-header">
                <h3>🗺️ A* Pathfinding</h3>
                <span className="formula-badge">f(n) = g(n) + h(n)</span>
            </div>

            <div className="grid-container">
                {grid.map((row, r) => (
                    <div key={r} className="grid-row">
                        {row.map((cell, c) => (
                            <div
                                key={`${r}-${c}`}
                                className={`grid-cell ${cell.isCurrent ? 'pulse' : ''}`}
                                style={{
                                    backgroundColor: getCellColor(cell),
                                    transition: 'all 0.2s ease',
                                }}
                            >
                                {cell.isStart && <span className="cell-icon">🚀</span>}
                                {cell.isGoal && <span className="cell-icon">🎯</span>}
                                {cell.f !== undefined && !cell.isStart && !cell.isGoal && (
                                    <span className="cell-value">{cell.f}</span>
                                )}
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <div className="pathfinding-legend">
                <span><span className="legend-sq start"></span> Start</span>
                <span><span className="legend-sq goal"></span> Goal</span>
                <span><span className="legend-sq wall"></span> Wall</span>
                <span><span className="legend-sq visited"></span> Visited</span>
                <span><span className="legend-sq path"></span> Path</span>
            </div>

            <div className="pathfinding-controls">
                <button onClick={() => setIsPlaying(true)} disabled={isPlaying} className="play-btn">
                    ▶️ Run A*
                </button>
                <button onClick={handleReset} className="reset-btn">
                    🔄 Reset
                </button>
            </div>

            <style>{`
                .pathfinding-container {
                    background: white;
                    border-radius: 12px;
                    padding: 16px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                
                .pathfinding-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 12px;
                }
                
                .pathfinding-header h3 {
                    margin: 0;
                    font-size: 16px;
                    color: #1f2937;
                }
                
                .formula-badge {
                    background: #ede9fe;
                    color: #7c3aed;
                    padding: 4px 10px;
                    border-radius: 6px;
                    font-size: 12px;
                    font-weight: 600;
                    font-family: monospace;
                }
                
                .grid-container {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    margin-bottom: 12px;
                }
                
                .grid-row {
                    display: flex;
                    gap: 2px;
                }
                
                .grid-cell {
                    width: 36px;
                    height: 36px;
                    border-radius: 4px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 10px;
                    font-weight: bold;
                    color: #374151;
                }
                
                .grid-cell.pulse {
                    animation: pulse 0.5s ease infinite;
                }
                
                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
                
                .cell-icon {
                    font-size: 16px;
                }
                
                .cell-value {
                    color: white;
                    font-size: 11px;
                    text-shadow: 0 1px 2px rgba(0,0,0,0.3);
                }
                
                .pathfinding-legend {
                    display: flex;
                    gap: 12px;
                    justify-content: center;
                    margin-bottom: 12px;
                    flex-wrap: wrap;
                }
                
                .pathfinding-legend span {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    font-size: 11px;
                    color: #6b7280;
                }
                
                .legend-sq {
                    width: 12px;
                    height: 12px;
                    border-radius: 2px;
                }
                
                .legend-sq.start { background: #10b981; }
                .legend-sq.goal { background: #ef4444; }
                .legend-sq.wall { background: #374151; }
                .legend-sq.visited { background: #93c5fd; }
                .legend-sq.path { background: #8b5cf6; }
                
                .pathfinding-controls {
                    display: flex;
                    gap: 8px;
                    justify-content: center;
                }
                
                .pathfinding-controls button {
                    padding: 8px 20px;
                    border: none;
                    border-radius: 8px;
                    font-size: 13px;
                    font-weight: 600;
                    cursor: pointer;
                }
                
                .play-btn { background: #8b5cf6; color: white; }
                .play-btn:hover:not(:disabled) { background: #7c3aed; }
                .reset-btn { background: #6b7280; color: white; }
                .reset-btn:hover { background: #4b5563; }
                
                .pathfinding-controls button:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
            `}</style>
        </div>
    );
};

export default AnimatedPathfinding;
