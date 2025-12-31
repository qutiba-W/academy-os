import React from 'react';
import { X, BookOpen } from 'lucide-react';

interface TutorialModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: string;
}

const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose, title, content }) => {
    if (!isOpen) return null;

    // Parse tutorial content for formatting
    const renderContent = (text: string) => {
        return text.split('\n').map((line, i) => {
            // Headers
            if (line.startsWith('**') && line.endsWith('**')) {
                return (
                    <h3 key={i} className="tutorial-header">
                        {line.replace(/\*\*/g, '')}
                    </h3>
                );
            }

            // Numbered steps
            const numMatch = line.match(/^(\d+)\.\s+(.+)$/);
            if (numMatch) {
                return (
                    <div key={i} className="tutorial-step">
                        <span className="step-num">{numMatch[1]}</span>
                        <span>{numMatch[2]}</span>
                    </div>
                );
            }

            // Bullet points
            if (line.startsWith('-') || line.startsWith('•')) {
                return (
                    <div key={i} className="tutorial-bullet">
                        <span className="bullet">•</span>
                        <span>{line.substring(1).trim()}</span>
                    </div>
                );
            }

            // Regular text
            if (line.trim()) {
                return <p key={i} className="tutorial-text">{line}</p>;
            }

            return <div key={i} className="tutorial-spacer"></div>;
        });
    };

    return (
        <div className="tutorial-overlay" onClick={onClose}>
            <div className="tutorial-modal" onClick={e => e.stopPropagation()}>
                <div className="tutorial-modal-header">
                    <div className="header-left">
                        <BookOpen size={20} />
                        <span>{title}</span>
                    </div>
                    <button className="close-btn" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="tutorial-modal-content">
                    {renderContent(content)}
                </div>

                <div className="tutorial-modal-footer">
                    <button className="got-it-btn" onClick={onClose}>
                        ✓ Got it!
                    </button>
                </div>
            </div>

            <style>{`
                .tutorial-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    animation: fadeIn 0.2s ease;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                .tutorial-modal {
                    background: white;
                    border-radius: 16px;
                    width: 90%;
                    max-width: 520px;
                    max-height: 80vh;
                    overflow: hidden;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                    animation: slideUp 0.3s ease;
                }
                
                @keyframes slideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                
                .tutorial-modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 18px 24px;
                    background: linear-gradient(135deg, #1a73e8, #4285f4);
                    color: white;
                }
                
                .header-left {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    font-weight: 600;
                    font-size: 17px;
                }
                
                .close-btn {
                    background: rgba(255,255,255,0.2);
                    border: none;
                    color: white;
                    width: 32px;
                    height: 32px;
                    border-radius: 8px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background 0.2s;
                }
                
                .close-btn:hover {
                    background: rgba(255,255,255,0.3);
                }
                
                .tutorial-modal-content {
                    padding: 24px;
                    overflow-y: auto;
                    max-height: 50vh;
                    line-height: 1.7;
                }
                
                .tutorial-header {
                    font-size: 16px;
                    font-weight: 700;
                    color: #1a73e8;
                    margin: 0 0 16px 0;
                    padding-bottom: 8px;
                    border-bottom: 2px solid #e8f0fe;
                }
                
                .tutorial-step {
                    display: flex;
                    gap: 12px;
                    align-items: flex-start;
                    margin: 12px 0;
                    padding: 12px 16px;
                    background: #f8f9fa;
                    border-radius: 10px;
                }
                
                .step-num {
                    background: #1a73e8;
                    color: white;
                    width: 26px;
                    height: 26px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 13px;
                    font-weight: 700;
                    flex-shrink: 0;
                }
                
                .tutorial-bullet {
                    display: flex;
                    gap: 10px;
                    padding: 6px 0 6px 8px;
                    color: #374151;
                }
                
                .tutorial-bullet .bullet {
                    color: #1a73e8;
                    font-weight: bold;
                }
                
                .tutorial-text {
                    color: #374151;
                    margin: 8px 0;
                }
                
                .tutorial-spacer {
                    height: 8px;
                }
                
                .tutorial-modal-footer {
                    padding: 16px 24px;
                    background: #f8f9fa;
                    border-top: 1px solid #e8eaed;
                }
                
                .got-it-btn {
                    width: 100%;
                    padding: 14px;
                    background: #1a73e8;
                    color: white;
                    border: none;
                    border-radius: 10px;
                    font-size: 15px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: background 0.2s;
                }
                
                .got-it-btn:hover {
                    background: #1557b0;
                }
            `}</style>
        </div>
    );
};

export default TutorialModal;
