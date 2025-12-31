import React from 'react';
import { useGameStore } from './stores/gameStore';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChallengePanel from './components/ChallengePanel';
import EditorPanel from './components/EditorPanel';

// =============================================
// PYTHON INSANITY
// By Qutaiba W. Mantfaji
// =============================================

function App() {
    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                <Header />
                <div className="game-area">
                    <ChallengePanel />
                    <EditorPanel />
                </div>
            </main>
        </div>
    );
}

export default App;
