import React, { useState, useEffect, useCallback } from 'react';

interface AnimatedTreeProps {
    algorithm: 'bfs' | 'dfs';
    autoPlay?: boolean;
}

interface TreeNode {
    id: number;
    x: number;
    y: number;
    label: string;
    children: number[];
}

const AnimatedSearchTree: React.FC<AnimatedTreeProps> = ({ algorithm, autoPlay = false }) => {
    const [visitedNodes, setVisitedNodes] = useState<Set<number>>(new Set());
    const [currentNode, setCurrentNode] = useState<number | null>(null);
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const [step, setStep] = useState(0);

    // Define tree structure
    const nodes: TreeNode[] = [
        { id: 0, x: 200, y: 30, label: 'A', children: [1, 2] },
        { id: 1, x: 100, y: 100, label: 'B', children: [3, 4] },
        { id: 2, x: 300, y: 100, label: 'C', children: [5, 6] },
        { id: 3, x: 50, y: 170, label: 'D', children: [] },
        { id: 4, x: 150, y: 170, label: 'E', children: [] },
        { id: 5, x: 250, y: 170, label: 'F', children: [] },
        { id: 6, x: 350, y: 170, label: 'G', children: [] },
    ];

    // BFS order: A, B, C, D, E, F, G (level by level)
    const bfsOrder = [0, 1, 2, 3, 4, 5, 6];

    // DFS order: A, B, D, E, C, F, G (depth first, left to right)
    const dfsOrder = [0, 1, 3, 4, 2, 5, 6];

    const traversalOrder = algorithm === 'bfs' ? bfsOrder : dfsOrder;

    const animate = useCallback(() => {
        if (step < traversalOrder.length) {
            const nodeId = traversalOrder[step];
            setCurrentNode(nodeId);
            setVisitedNodes(prev => new Set([...prev, nodeId]));
            setStep(prev => prev + 1);
        } else {
            setIsPlaying(false);
            setCurrentNode(null);
        }
    }, [step, traversalOrder]);

    useEffect(() => {
        if (isPlaying) {
            const timer = setTimeout(animate, 800);
            return () => clearTimeout(timer);
        }
    }, [isPlaying, animate]);

    const handleReset = () => {
        setVisitedNodes(new Set());
        setCurrentNode(null);
        setStep(0);
        setIsPlaying(false);
    };

    const handlePlay = () => {
        if (step >= traversalOrder.length) {
            handleReset();
        }
        setIsPlaying(true);
    };

    const handleStep = () => {
        if (step < traversalOrder.length) {
            animate();
        }
    };

    const getNodeColor = (nodeId: number) => {
        if (currentNode === nodeId) return '#fbbf24'; // Yellow - current
        if (visitedNodes.has(nodeId)) return algorithm === 'bfs' ? '#3b82f6' : '#10b981'; // Blue for BFS, Green for DFS
        return '#e5e7eb'; // Gray - unvisited
    };

    return (
        <div className="animated-tree-container">
            <div className="tree-header">
                <h3>{algorithm === 'bfs' ? '🔵 Breadth-First Search' : '🟢 Depth-First Search'}</h3>
                <span className="step-counter">Step: {step} / {traversalOrder.length}</span>
            </div>

            <svg width="400" height="220" viewBox="0 0 400 220">
                {/* Draw edges first */}
                {nodes.map(node =>
                    node.children.map(childId => {
                        const child = nodes[childId];
                        return (
                            <line
                                key={`${node.id}-${childId}`}
                                x1={node.x}
                                y1={node.y + 20}
                                x2={child.x}
                                y2={child.y}
                                stroke="#d1d5db"
                                strokeWidth="2"
                            />
                        );
                    })
                )}

                {/* Draw nodes */}
                {nodes.map(node => (
                    <g key={node.id}>
                        <circle
                            cx={node.x}
                            cy={node.y + 20}
                            r="22"
                            fill={getNodeColor(node.id)}
                            stroke={currentNode === node.id ? '#f59e0b' : '#9ca3af'}
                            strokeWidth={currentNode === node.id ? 4 : 2}
                            style={{
                                transition: 'all 0.3s ease',
                                filter: currentNode === node.id ? 'drop-shadow(0 0 8px rgba(251, 191, 36, 0.6))' : 'none'
                            }}
                        />
                        <text
                            x={node.x}
                            y={node.y + 26}
                            textAnchor="middle"
                            fill={visitedNodes.has(node.id) ? 'white' : '#374151'}
                            fontWeight="bold"
                            fontSize="14"
                        >
                            {node.label}
                        </text>
                    </g>
                ))}
            </svg>

            <div className="tree-controls">
                <button onClick={handlePlay} disabled={isPlaying} className="play-btn">
                    ▶️ Play
                </button>
                <button onClick={handleStep} disabled={isPlaying || step >= traversalOrder.length} className="step-btn">
                    ⏭️ Step
                </button>
                <button onClick={handleReset} className="reset-btn">
                    🔄 Reset
                </button>
            </div>

            <div className="tree-legend">
                <span className="legend-item">
                    <span className="legend-color unvisited"></span> Unvisited
                </span>
                <span className="legend-item">
                    <span className="legend-color current"></span> Current
                </span>
                <span className="legend-item">
                    <span className="legend-color visited" style={{ background: algorithm === 'bfs' ? '#3b82f6' : '#10b981' }}></span> Visited
                </span>
            </div>

            <style>{`
                .animated-tree-container {
                    background: white;
                    border-radius: 12px;
                    padding: 16px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                
                .tree-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 12px;
                }
                
                .tree-header h3 {
                    margin: 0;
                    font-size: 16px;
                    color: #1f2937;
                }
                
                .step-counter {
                    font-size: 13px;
                    color: #6b7280;
                    font-weight: 500;
                }
                
                .tree-controls {
                    display: flex;
                    gap: 8px;
                    margin-top: 12px;
                }
                
                .tree-controls button {
                    padding: 8px 16px;
                    border: none;
                    border-radius: 8px;
                    font-size: 13px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                
                .play-btn {
                    background: #10b981;
                    color: white;
                }
                
                .play-btn:hover:not(:disabled) {
                    background: #059669;
                }
                
                .step-btn {
                    background: #3b82f6;
                    color: white;
                }
                
                .step-btn:hover:not(:disabled) {
                    background: #2563eb;
                }
                
                .reset-btn {
                    background: #6b7280;
                    color: white;
                }
                
                .reset-btn:hover {
                    background: #4b5563;
                }
                
                .tree-controls button:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
                
                .tree-legend {
                    display: flex;
                    gap: 16px;
                    margin-top: 12px;
                    justify-content: center;
                }
                
                .legend-item {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 12px;
                    color: #6b7280;
                }
                
                .legend-color {
                    width: 14px;
                    height: 14px;
                    border-radius: 50%;
                }
                
                .legend-color.unvisited {
                    background: #e5e7eb;
                    border: 1px solid #9ca3af;
                }
                
                .legend-color.current {
                    background: #fbbf24;
                }
                
                .legend-color.visited {
                    background: #3b82f6;
                }
            `}</style>
        </div>
    );
};

export default AnimatedSearchTree;
