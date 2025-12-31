import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, SkipForward, RotateCcw, Plus, Trash2 } from 'lucide-react';

// Types
interface GraphNode {
    id: string;
    x: number;
    y: number;
    label: string;
    state: 'unvisited' | 'visiting' | 'visited';
}

interface GraphEdge {
    from: string;
    to: string;
    weight?: number;
}

interface AIGraphCanvasProps {
    algorithm?: 'bfs' | 'dfs' | 'astar';
    onComplete?: (path: string[]) => void;
}

const AIGraphCanvas: React.FC<AIGraphCanvasProps> = ({ algorithm = 'bfs', onComplete }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [nodes, setNodes] = useState<GraphNode[]>([]);
    const [edges, setEdges] = useState<GraphEdge[]>([]);
    const [selectedNode, setSelectedNode] = useState<string | null>(null);
    const [isDrawingEdge, setIsDrawingEdge] = useState(false);
    const [isRunning, setIsRunning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [visitOrder, setVisitOrder] = useState<string[]>([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [mode, setMode] = useState<'add' | 'connect' | 'select'>('add');

    const NODE_RADIUS = 25;

    // Colors
    const COLORS = {
        unvisited: '#e8eaed',
        visiting: '#fbbc04',
        visited: '#34a853',
        selected: '#1a73e8',
        edge: '#5f6368',
        edgeActive: '#1a73e8',
        text: '#202124',
        background: '#ffffff'
    };

    // Draw the graph
    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Clear canvas
        ctx.fillStyle = COLORS.background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw grid pattern
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 1;
        for (let x = 0; x < canvas.width; x += 30) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += 30) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        // Draw edges
        edges.forEach(edge => {
            const fromNode = nodes.find(n => n.id === edge.from);
            const toNode = nodes.find(n => n.id === edge.to);
            if (!fromNode || !toNode) return;

            const isActive = visitOrder.includes(edge.from) && visitOrder.includes(edge.to);

            ctx.strokeStyle = isActive ? COLORS.edgeActive : COLORS.edge;
            ctx.lineWidth = isActive ? 3 : 2;
            ctx.beginPath();
            ctx.moveTo(fromNode.x, fromNode.y);
            ctx.lineTo(toNode.x, toNode.y);
            ctx.stroke();

            // Draw arrow
            const angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
            const arrowX = toNode.x - Math.cos(angle) * NODE_RADIUS;
            const arrowY = toNode.y - Math.sin(angle) * NODE_RADIUS;

            ctx.fillStyle = isActive ? COLORS.edgeActive : COLORS.edge;
            ctx.beginPath();
            ctx.moveTo(arrowX, arrowY);
            ctx.lineTo(
                arrowX - 10 * Math.cos(angle - Math.PI / 6),
                arrowY - 10 * Math.sin(angle - Math.PI / 6)
            );
            ctx.lineTo(
                arrowX - 10 * Math.cos(angle + Math.PI / 6),
                arrowY - 10 * Math.sin(angle + Math.PI / 6)
            );
            ctx.closePath();
            ctx.fill();
        });

        // Draw nodes
        nodes.forEach(node => {
            const isSelected = selectedNode === node.id;

            // Node circle
            ctx.beginPath();
            ctx.arc(node.x, node.y, NODE_RADIUS, 0, Math.PI * 2);

            if (isSelected) {
                ctx.fillStyle = COLORS.selected;
            } else {
                ctx.fillStyle = COLORS[node.state];
            }
            ctx.fill();

            ctx.strokeStyle = isSelected ? COLORS.selected : '#5f6368';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Node label
            ctx.fillStyle = node.state === 'unvisited' && !isSelected ? COLORS.text : '#fff';
            ctx.font = 'bold 14px Roboto, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.label, node.x, node.y);

            // Visit order badge
            const orderIndex = visitOrder.indexOf(node.id);
            if (orderIndex !== -1 && orderIndex <= currentStep) {
                ctx.fillStyle = '#1a73e8';
                ctx.beginPath();
                ctx.arc(node.x + 18, node.y - 18, 12, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#fff';
                ctx.font = 'bold 10px Roboto, sans-serif';
                ctx.fillText(String(orderIndex + 1), node.x + 18, node.y - 18);
            }
        });

    }, [nodes, edges, selectedNode, visitOrder, currentStep]);

    useEffect(() => {
        draw();
    }, [draw]);

    // Handle canvas click
    const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Check if clicked on existing node
        const clickedNode = nodes.find(n =>
            Math.sqrt((n.x - x) ** 2 + (n.y - y) ** 2) < NODE_RADIUS
        );

        if (mode === 'add' && !clickedNode) {
            // Add new node
            const newLabel = String.fromCharCode(65 + nodes.length); // A, B, C...
            const newNode: GraphNode = {
                id: `node-${Date.now()}`,
                x,
                y,
                label: newLabel,
                state: 'unvisited'
            };
            setNodes([...nodes, newNode]);
        } else if (mode === 'connect' && clickedNode) {
            if (!selectedNode) {
                setSelectedNode(clickedNode.id);
            } else if (selectedNode !== clickedNode.id) {
                // Create edge
                const newEdge: GraphEdge = {
                    from: selectedNode,
                    to: clickedNode.id
                };
                if (!edges.some(e => e.from === newEdge.from && e.to === newEdge.to)) {
                    setEdges([...edges, newEdge]);
                }
                setSelectedNode(null);
            }
        } else if (mode === 'select' && clickedNode) {
            setSelectedNode(clickedNode.id === selectedNode ? null : clickedNode.id);
        }
    };

    // BFS Algorithm
    const runBFS = () => {
        if (nodes.length === 0) return [];

        const order: string[] = [];
        const visited = new Set<string>();
        const queue = [nodes[0].id];

        while (queue.length > 0) {
            const nodeId = queue.shift()!;
            if (visited.has(nodeId)) continue;

            visited.add(nodeId);
            order.push(nodeId);

            // Get neighbors
            const neighbors = edges
                .filter(e => e.from === nodeId)
                .map(e => e.to)
                .filter(id => !visited.has(id));

            queue.push(...neighbors);
        }

        return order;
    };

    // DFS Algorithm
    const runDFS = () => {
        if (nodes.length === 0) return [];

        const order: string[] = [];
        const visited = new Set<string>();

        const dfs = (nodeId: string) => {
            if (visited.has(nodeId)) return;

            visited.add(nodeId);
            order.push(nodeId);

            const neighbors = edges
                .filter(e => e.from === nodeId)
                .map(e => e.to);

            neighbors.forEach(dfs);
        };

        dfs(nodes[0].id);
        return order;
    };

    // Run algorithm
    const startAlgorithm = () => {
        const order = algorithm === 'bfs' ? runBFS() : runDFS();
        setVisitOrder(order);
        setCurrentStep(0);
        setIsRunning(true);
        setIsPaused(false);

        // Reset node states
        setNodes(nodes.map(n => ({ ...n, state: 'unvisited' })));
    };

    // Animation step
    useEffect(() => {
        if (!isRunning || isPaused) return;

        if (currentStep >= visitOrder.length) {
            setIsRunning(false);
            onComplete?.(visitOrder.map(id => nodes.find(n => n.id === id)?.label || ''));
            return;
        }

        const timer = setTimeout(() => {
            const nodeId = visitOrder[currentStep];
            setNodes(prev => prev.map(n =>
                n.id === nodeId
                    ? { ...n, state: 'visited' }
                    : n.state === 'unvisited' && visitOrder.slice(0, currentStep + 2).includes(n.id)
                        ? { ...n, state: 'visiting' }
                        : n
            ));
            setCurrentStep(prev => prev + 1);
        }, 800);

        return () => clearTimeout(timer);
    }, [isRunning, isPaused, currentStep, visitOrder, nodes, onComplete]);

    // Step forward
    const stepForward = () => {
        if (currentStep < visitOrder.length) {
            const nodeId = visitOrder[currentStep];
            setNodes(prev => prev.map(n =>
                n.id === nodeId ? { ...n, state: 'visited' } : n
            ));
            setCurrentStep(prev => prev + 1);
        }
    };

    // Reset
    const reset = () => {
        setNodes(nodes.map(n => ({ ...n, state: 'unvisited' })));
        setVisitOrder([]);
        setCurrentStep(0);
        setIsRunning(false);
        setIsPaused(false);
    };

    // Clear all
    const clearAll = () => {
        setNodes([]);
        setEdges([]);
        setSelectedNode(null);
        setVisitOrder([]);
        setCurrentStep(0);
        setIsRunning(false);
    };

    return (
        <div className="ai-graph-container">
            {/* Toolbar */}
            <div className="graph-toolbar">
                <div className="toolbar-group">
                    <button
                        className={`tool-btn ${mode === 'add' ? 'active' : ''}`}
                        onClick={() => setMode('add')}
                        title="Add Node"
                    >
                        <Plus size={16} /> Node
                    </button>
                    <button
                        className={`tool-btn ${mode === 'connect' ? 'active' : ''}`}
                        onClick={() => setMode('connect')}
                        title="Connect Nodes"
                    >
                        🔗 Edge
                    </button>
                </div>

                <div className="toolbar-group">
                    <button
                        className="tool-btn danger"
                        onClick={clearAll}
                        title="Clear All"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>

                <div className="toolbar-divider"></div>

                <div className="toolbar-group playback">
                    {!isRunning ? (
                        <button className="play-btn" onClick={startAlgorithm} disabled={nodes.length === 0}>
                            <Play size={18} /> Run {algorithm.toUpperCase()}
                        </button>
                    ) : (
                        <>
                            <button className="tool-btn" onClick={() => setIsPaused(!isPaused)}>
                                {isPaused ? <Play size={16} /> : <Pause size={16} />}
                            </button>
                            <button className="tool-btn" onClick={stepForward} disabled={!isPaused}>
                                <SkipForward size={16} />
                            </button>
                        </>
                    )}
                    <button className="tool-btn" onClick={reset}>
                        <RotateCcw size={16} />
                    </button>
                </div>

                <div className="step-counter">
                    Step: {currentStep} / {visitOrder.length || '?'}
                </div>
            </div>

            {/* Canvas */}
            <canvas
                ref={canvasRef}
                width={600}
                height={350}
                onClick={handleCanvasClick}
                className="graph-canvas"
            />

            {/* Legend */}
            <div className="graph-legend">
                <span className="legend-item">
                    <span className="legend-dot unvisited"></span> Unvisited
                </span>
                <span className="legend-item">
                    <span className="legend-dot visiting"></span> In Queue
                </span>
                <span className="legend-item">
                    <span className="legend-dot visited"></span> Visited
                </span>
            </div>

            {/* Visit Order */}
            {visitOrder.length > 0 && (
                <div className="visit-order">
                    <strong>Traversal Order:</strong> {
                        visitOrder.slice(0, currentStep).map(id =>
                            nodes.find(n => n.id === id)?.label
                        ).join(' → ')
                    }
                </div>
            )}

            <style>{`
                .ai-graph-container {
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                
                .graph-toolbar {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 16px;
                    background: #f8f9fa;
                    border-bottom: 1px solid #e8eaed;
                    flex-wrap: wrap;
                }
                
                .toolbar-group {
                    display: flex;
                    gap: 8px;
                }
                
                .toolbar-divider {
                    width: 1px;
                    height: 24px;
                    background: #e8eaed;
                }
                
                .tool-btn {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    padding: 8px 12px;
                    border: 1px solid #e8eaed;
                    border-radius: 6px;
                    background: white;
                    cursor: pointer;
                    font-size: 13px;
                    transition: all 0.2s;
                }
                
                .tool-btn:hover {
                    background: #f8f9fa;
                }
                
                .tool-btn.active {
                    background: #1a73e8;
                    color: white;
                    border-color: #1a73e8;
                }
                
                .tool-btn.danger:hover {
                    background: #ffebee;
                    border-color: #d93025;
                    color: #d93025;
                }
                
                .play-btn {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 8px 16px;
                    background: #1a73e8;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    font-size: 13px;
                    font-weight: 600;
                    cursor: pointer;
                }
                
                .play-btn:hover:not(:disabled) {
                    background: #1557b0;
                }
                
                .play-btn:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
                
                .step-counter {
                    margin-left: auto;
                    font-size: 13px;
                    color: #5f6368;
                    font-weight: 500;
                }
                
                .graph-canvas {
                    display: block;
                    cursor: crosshair;
                    border-bottom: 1px solid #e8eaed;
                }
                
                .graph-legend {
                    display: flex;
                    gap: 20px;
                    padding: 12px 16px;
                    background: #f8f9fa;
                    font-size: 13px;
                }
                
                .legend-item {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                
                .legend-dot {
                    width: 14px;
                    height: 14px;
                    border-radius: 50%;
                    border: 2px solid #5f6368;
                }
                
                .legend-dot.unvisited { background: #e8eaed; }
                .legend-dot.visiting { background: #fbbc04; }
                .legend-dot.visited { background: #34a853; }
                
                .visit-order {
                    padding: 12px 16px;
                    background: #e8f0fe;
                    font-size: 14px;
                    color: #1a73e8;
                }
            `}</style>
        </div>
    );
};

export default AIGraphCanvas;
