import React, { useState } from 'react';
import AnimatedSearchTree from './AnimatedSearchTree';
import AnimatedMinimaxTree from './AnimatedMinimaxTree';
import AnimatedPathfinding from './AnimatedPathfinding';

type VisualizationType = 'bfs' | 'dfs' | 'astar' | 'minimax';

const VisualizationHub: React.FC = () => {
    const [activeViz, setActiveViz] = useState<VisualizationType>('bfs');

    const visualizations: { id: VisualizationType; label: string; icon: string }[] = [
        { id: 'bfs', label: 'BFS Tree', icon: '🔵' },
        { id: 'dfs', label: 'DFS Tree', icon: '🟢' },
        { id: 'astar', label: 'A* Path', icon: '🗺️' },
        { id: 'minimax', label: 'Minimax', icon: '🎮' },
    ];

    return (
        <div className="viz-hub">
            <div className="viz-tabs">
                {visualizations.map(viz => (
                    <button
                        key={viz.id}
                        className={`viz-tab ${activeViz === viz.id ? 'active' : ''}`}
                        onClick={() => setActiveViz(viz.id)}
                    >
                        <span className="viz-icon">{viz.icon}</span>
                        <span>{viz.label}</span>
                    </button>
                ))}
            </div>

            <div className="viz-content">
                {activeViz === 'bfs' && <AnimatedSearchTree algorithm="bfs" />}
                {activeViz === 'dfs' && <AnimatedSearchTree algorithm="dfs" />}
                {activeViz === 'astar' && <AnimatedPathfinding />}
                {activeViz === 'minimax' && <AnimatedMinimaxTree />}
            </div>

            <style>{`
                .viz-hub {
                    padding: 16px;
                }
                
                .viz-tabs {
                    display: flex;
                    gap: 8px;
                    margin-bottom: 16px;
                    flex-wrap: wrap;
                }
                
                .viz-tab {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 10px 16px;
                    border: 2px solid #e5e7eb;
                    background: white;
                    border-radius: 10px;
                    font-size: 13px;
                    font-weight: 600;
                    color: #6b7280;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                
                .viz-tab:hover {
                    border-color: #93c5fd;
                    color: #3b82f6;
                }
                
                .viz-tab.active {
                    background: #3b82f6;
                    border-color: #3b82f6;
                    color: white;
                }
                
                .viz-icon {
                    font-size: 16px;
                }
                
                .viz-content {
                    max-width: 550px;
                }
            `}</style>
        </div>
    );
};

export default VisualizationHub;
