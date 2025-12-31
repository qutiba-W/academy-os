import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { GAME_CURRICULUM } from './curriculum';
import { EXCEL_CURRICULUM } from './excelCurriculum';
import { AI_CURRICULUM } from './aiCurriculum';

// =============================================
// GAME STATE STORE
// Supports Multiple Courses: Python, Excel & AI
// By Qutaiba W. Mantfaji
// With Auto-Save Persistence
// =============================================

export type CourseType = 'python' | 'excel' | 'ai';

export interface Challenge {
    id: string;
    title: string;
    description: string;
    starterCode: string;
    solution: string;
    hints: string[];
    expectedOutput?: string;
    concept: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    requirements: string[];
    starterCode: string;
    concepts: string[];
}

export interface Level {
    id: string;
    actId: number;
    levelNumber: number;
    title: string;
    challenges: Challenge[];
    project?: Project;
    unlocked: boolean;
    completed: boolean;
    mastery: number;
}

export interface Act {
    id: number;
    title: string;
    subtitle: string;
    levels: Level[];
    unlocked: boolean;
    completed: boolean;
}

export interface PlayerStats {
    xp: number;
    level: number;
    mistakes: Record<string, number>;
    compoundPenalty: number;
    badges: string[];
    totalTimePlayedMs: number;
}

export interface ExecutionResult {
    success: boolean;
    output: string;
    error?: {
        type: string;
        message: string;
        line?: number;
    };
    executionTimeMs: number;
}

interface GameState {
    currentCourse: CourseType;
    currentActId: number;
    currentLevelId: string;
    currentChallengeIndex: number;
    showingProject: boolean;
    acts: Act[];
    playerStats: PlayerStats;
    currentCode: string;
    lastExecutionResult: ExecutionResult | null;
    isExecuting: boolean;
    teacherMode: boolean;
    levelCompleted: boolean;
    lastSavedAt: number | null;

    switchCourse: (course: CourseType) => void;
    setCurrentAct: (actId: number) => void;
    setCurrentLevel: (levelId: string) => void;
    setCurrentChallenge: (index: number) => void;
    setCurrentCode: (code: string) => void;
    executeCode: () => Promise<void>;
    completeChallenge: () => void;
    nextLevel: () => void;
    showProject: () => void;
    hideProject: () => void;
    addMistake: (errorType: string) => void;
    addXP: (amount: number) => void;
    toggleTeacherMode: () => void;
    resetLevel: () => void;
    resetProgress: () => void;
}

// Use curriculum from curriculum.ts
const INITIAL_ACTS: Act[] = GAME_CURRICULUM;

const INITIAL_STATS: PlayerStats = {
    xp: 0,
    level: 1,
    mistakes: {},
    compoundPenalty: 1.0,
    badges: [],
    totalTimePlayedMs: 0
};

export const useGameStore = create<GameState>()(
    persist(
        (set, get) => ({
            currentCourse: 'python' as CourseType,
            currentActId: 0,
            currentLevelId: 'act0-level1',
            currentChallengeIndex: 0,
            showingProject: false,
            acts: INITIAL_ACTS,
            playerStats: INITIAL_STATS,
            currentCode: INITIAL_ACTS[0]?.levels[0]?.challenges[0]?.starterCode || '',
            lastExecutionResult: null,
            isExecuting: false,
            teacherMode: false,
            levelCompleted: false,
            lastSavedAt: null,

            switchCourse: (course) => {
                const getCurriculum = () => {
                    switch (course) {
                        case 'python': return GAME_CURRICULUM;
                        case 'excel': return EXCEL_CURRICULUM;
                        case 'ai': return AI_CURRICULUM;
                        default: return GAME_CURRICULUM;
                    }
                };
                const getFirstLevelId = () => {
                    switch (course) {
                        case 'python': return 'act0-level1';
                        case 'excel': return 'excel0-level1';
                        case 'ai': return 'ai1-level1';
                        default: return 'act0-level1';
                    }
                };
                const newActs = getCurriculum();
                const firstLevelId = getFirstLevelId();
                set({
                    currentCourse: course,
                    acts: newActs,
                    currentActId: 0,
                    currentLevelId: firstLevelId,
                    currentChallengeIndex: 0,
                    currentCode: newActs[0]?.levels[0]?.challenges[0]?.starterCode || '',
                    levelCompleted: false,
                    showingProject: false,
                    lastExecutionResult: null
                });
            },

            setCurrentAct: (actId) => set({ currentActId: actId }),

            setCurrentLevel: (levelId) => {
                const { acts } = get();
                for (const act of acts) {
                    const level = act.levels.find(l => l.id === levelId);
                    if (level && level.unlocked) {
                        set({
                            currentActId: act.id,
                            currentLevelId: levelId,
                            currentChallengeIndex: 0,
                            currentCode: level.challenges[0]?.starterCode || '',
                            levelCompleted: false,
                            showingProject: false,
                            lastExecutionResult: null
                        });
                        break;
                    }
                }
            },

            setCurrentChallenge: (index) => {
                const { acts, currentActId, currentLevelId } = get();
                const act = acts.find(a => a.id === currentActId);
                const level = act?.levels.find(l => l.id === currentLevelId);
                const challenge = level?.challenges[index];

                if (challenge) {
                    set({
                        currentChallengeIndex: index,
                        currentCode: challenge.starterCode,
                        lastExecutionResult: null
                    });
                }
            },

            setCurrentCode: (code) => set({ currentCode: code }),

            executeCode: async () => {
                // Execution is now handled by EditorPanel using Pyodide
                set({ isExecuting: true });
                await new Promise(resolve => setTimeout(resolve, 100));
                set({ isExecuting: false });
            },

            completeChallenge: () => {
                const { acts, currentActId, currentLevelId, currentChallengeIndex } = get();

                const act = acts.find(a => a.id === currentActId);
                const level = act?.levels.find(l => l.id === currentLevelId);

                if (!level) return;

                const nextChallengeIndex = currentChallengeIndex + 1;
                const allChallengesComplete = nextChallengeIndex >= level.challenges.length;

                if (allChallengesComplete) {
                    set({ levelCompleted: true });
                } else {
                    const nextChallenge = level.challenges[nextChallengeIndex];
                    set({
                        currentChallengeIndex: nextChallengeIndex,
                        currentCode: nextChallenge.starterCode,
                        lastExecutionResult: null
                    });
                }

                get().addXP(100);
            },

            nextLevel: () => {
                const { acts, currentActId, currentLevelId } = get();

                const act = acts.find(a => a.id === currentActId);
                if (!act) return;

                const currentLevelIndex = act.levels.findIndex(l => l.id === currentLevelId);
                const nextLevelIndex = currentLevelIndex + 1;

                if (nextLevelIndex < act.levels.length) {
                    const nextLevel = act.levels[nextLevelIndex];

                    set({
                        acts: acts.map(a => {
                            if (a.id !== currentActId) return a;
                            return {
                                ...a,
                                levels: a.levels.map((l, i) => {
                                    if (l.id === currentLevelId) {
                                        return { ...l, completed: true, mastery: 100 };
                                    }
                                    if (i === nextLevelIndex) {
                                        return { ...l, unlocked: true };
                                    }
                                    return l;
                                })
                            };
                        }),
                        currentLevelId: nextLevel.id,
                        currentChallengeIndex: 0,
                        currentCode: nextLevel.challenges[0]?.starterCode || '',
                        levelCompleted: false,
                        showingProject: false,
                        lastExecutionResult: null
                    });
                } else {
                    const nextActId = currentActId + 1;
                    const nextAct = acts.find(a => a.id === nextActId);

                    if (nextAct && nextAct.levels.length > 0) {
                        set({
                            acts: acts.map(a => {
                                if (a.id === currentActId) {
                                    return {
                                        ...a,
                                        completed: true,
                                        levels: a.levels.map(l =>
                                            l.id === currentLevelId ? { ...l, completed: true, mastery: 100 } : l
                                        )
                                    };
                                }
                                if (a.id === nextActId) {
                                    return {
                                        ...a,
                                        unlocked: true,
                                        levels: a.levels.map((l, i) =>
                                            i === 0 ? { ...l, unlocked: true } : l
                                        )
                                    };
                                }
                                return a;
                            }),
                            currentActId: nextActId,
                            currentLevelId: nextAct.levels[0].id,
                            currentChallengeIndex: 0,
                            currentCode: nextAct.levels[0].challenges[0]?.starterCode || '',
                            levelCompleted: false,
                            showingProject: false,
                            lastExecutionResult: null
                        });
                    }
                }
            },

            showProject: () => {
                const { acts, currentActId, currentLevelId } = get();
                const act = acts.find(a => a.id === currentActId);
                const level = act?.levels.find(l => l.id === currentLevelId);

                if (level?.project) {
                    set({
                        showingProject: true,
                        currentCode: level.project.starterCode,
                        lastExecutionResult: null
                    });
                }
            },

            hideProject: () => set({ showingProject: false }),

            addMistake: (errorType) => {
                set(state => ({
                    playerStats: {
                        ...state.playerStats,
                        mistakes: {
                            ...state.playerStats.mistakes,
                            [errorType]: (state.playerStats.mistakes[errorType] || 0) + 1
                        },
                        compoundPenalty: state.playerStats.compoundPenalty + 0.02
                    }
                }));
            },

            addXP: (amount) => {
                set(state => {
                    const newXP = state.playerStats.xp + amount;
                    const newLevel = Math.floor(newXP / 500) + 1;
                    return {
                        playerStats: {
                            ...state.playerStats,
                            xp: newXP,
                            level: newLevel
                        }
                    };
                });
            },

            toggleTeacherMode: () => set(state => ({ teacherMode: !state.teacherMode })),

            resetLevel: () => {
                const { acts, currentActId, currentLevelId, currentChallengeIndex, showingProject } = get();
                const act = acts.find(a => a.id === currentActId);
                const level = act?.levels.find(l => l.id === currentLevelId);

                if (showingProject && level?.project) {
                    set({ currentCode: level.project.starterCode, lastExecutionResult: null });
                } else {
                    const challenge = level?.challenges[currentChallengeIndex];
                    set({ currentCode: challenge?.starterCode || '', lastExecutionResult: null });
                }
            },

            resetProgress: () => {
                localStorage.removeItem('python-insanity-storage');
                window.location.reload();
            }
        }),
        {
            name: 'python-insanity-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                currentActId: state.currentActId,
                currentLevelId: state.currentLevelId,
                currentChallengeIndex: state.currentChallengeIndex,
                acts: state.acts,
                playerStats: state.playerStats,
                teacherMode: state.teacherMode,
                lastSavedAt: Date.now()
            }),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    const act = state.acts.find(a => a.id === state.currentActId);
                    const level = act?.levels.find(l => l.id === state.currentLevelId);
                    const challenge = level?.challenges[state.currentChallengeIndex];
                    if (challenge) {
                        state.currentCode = challenge.starterCode;
                    }
                }
            }
        }
    )
);
