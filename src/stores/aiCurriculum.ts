import { Act } from './gameStore';

// =============================================
// INTRO TO AI - Complete Game Curriculum
// University-Level Theory Course (Weeks 2-10)
// By Qutaiba W. Mantfaji
// =============================================

export const AI_CURRICULUM: Act[] = [
    // =============================================
    // ACT 1: INTELLIGENT AGENTS (Week 2)
    // =============================================
    {
        id: 0,
        title: 'Intelligent Agents',
        subtitle: 'Week 2: Rationality & PEAS',
        unlocked: true,
        completed: false,
        levels: [
            {
                id: 'ai1-level1',
                actId: 0,
                levelNumber: 1,
                title: 'Rationality',
                unlocked: true,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-1-1',
                        title: 'Rational Agent Decision',
                        description: `**CONCEPT: Rationality**

A **rational agent** chooses actions that maximize its expected performance measure, given the percept sequence so far and built-in knowledge.

**Key Principle:** Rationality ≠ Omniscience. A rational agent does what's best based on available information.

**Performance Measure Example:**
• Vacuum cleaner: +20 points per clean room
• Energy cost: -5 points per action

---

**SCENARIO:**
A vacuum agent cleans 2 rooms (+20 × 2 = +40 pts) but burns 3 energy units (-5 × 3 = -15 pts).
Net score: +25 points.

Alternative: Do nothing = 0 points.

Is choosing to clean RATIONAL?`,
                        starterCode: 'Yes or No?',
                        solution: 'Yes',
                        hints: ['+40 - 15 = +25 > 0', 'Rational = maximizes expected utility', 'Doing nothing gives 0, cleaning gives +25'],
                        expectedOutput: 'Yes',
                        concept: 'Rationality'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai1-level2',
                actId: 0,
                levelNumber: 2,
                title: 'PEAS Framework',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-1-2',
                        title: 'PEAS Classification',
                        description: `**CONCEPT: PEAS Framework**

To design a rational agent, we must specify:

• **P**erformance Measure: How do we measure success?
• **E**nvironment: What world does the agent operate in?
• **A**ctuators: How does the agent act on the world?
• **S**ensors: How does the agent perceive the world?

**Example - Taxi Agent:**
• P: Safe, fast, legal ride, maximize profits
• E: Roads, traffic, pedestrians, weather, traffic laws
• A: Steering, brakes, accelerator, horn, signals
• S: Cameras, GPS, speedometer, engine sensors

---

**QUESTION:**
For an Automated Taxi, where do "Traffic Laws" belong in PEAS?

(Answer: P, E, A, or S)`,
                        starterCode: 'P, E, A, or S?',
                        solution: 'E',
                        hints: ['Traffic laws are part of the world', 'They are rules in the environment', 'Not a sensor or actuator'],
                        expectedOutput: 'E',
                        concept: 'PEAS'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai1-level3',
                actId: 0,
                levelNumber: 3,
                title: 'Environment Types',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-1-3',
                        title: 'Observable Environments',
                        description: `**CONCEPT: Observable Environments**

• **Fully Observable:** Agent's sensors give complete world state at each time step.
  - Example: Chess (you see all pieces)

• **Partially Observable:** Agent cannot see everything.
  - Example: Poker (you don't see opponent's cards)
  - Example: Driving (sensors have blind spots)

The type of observability affects which agent architecture is needed.

---

**QUESTION:**
Is Poker a Fully Observable or Partially Observable environment?`,
                        starterCode: 'Fully or Partially?',
                        solution: 'Partially',
                        hints: ['Can you see opponent cards?', "You don't have complete information", 'Hidden information = partial'],
                        expectedOutput: 'Partially',
                        concept: 'Observability'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai1-level4',
                actId: 0,
                levelNumber: 4,
                title: 'Agent Types',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-1-4',
                        title: 'Model-Based Agents',
                        description: `**CONCEPT: Agent Architectures**

1. **Simple Reflex Agent:** Acts only on current percept (if dirty → clean)

2. **Model-Based Reflex Agent:** Maintains internal state to track unobserved aspects
   - Keeps a "model" of how the world works
   - Updates state based on percepts + actions

3. **Goal-Based Agent:** Has goals, plans actions to achieve them

4. **Utility-Based Agent:** Maximizes a utility function (not just goals)

5. **Learning Agent:** Improves performance over time

---

**QUESTION:**
Which agent type keeps internal state to handle parts of the world that are currently invisible?`,
                        starterCode: 'Agent Type Name?',
                        solution: 'Model-Based',
                        hints: ['It maintains a "model" of the world', 'Tracks unobservable state', 'Not simple reflex'],
                        expectedOutput: 'Model-Based',
                        concept: 'Agent Types'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai1-level5',
                actId: 0,
                levelNumber: 5,
                title: 'Environment Properties',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-1-5',
                        title: 'Static vs Dynamic',
                        description: `**CONCEPT: Static vs Dynamic Environments**

• **Static:** Environment doesn't change while agent deliberates
  - Example: Chess, Crossword puzzle
  - Agent has time to think

• **Dynamic:** Environment can change during deliberation
  - Example: Driving, Real-time games
  - Agent must act quickly or decide not to act

• **Semi-dynamic:** Environment static, but performance score changes with time
  - Example: Timed chess

---

**QUESTION:**
Is Chess a Static or Dynamic environment?`,
                        starterCode: 'Static or Dynamic?',
                        solution: 'Static',
                        hints: ['Opponent waits for your move', 'Board doesn\'t change while thinking', 'No time pressure (unless timed)'],
                        expectedOutput: 'Static',
                        concept: 'Static/Dynamic'
                    }
                ],
                project: {
                    id: 'ai-proj-1',
                    title: 'Agent Design Challenge',
                    description: 'Design the PEAS for a Smart Home Thermostat agent.',
                    requirements: [
                        'Define Performance measure',
                        'List Environment factors',
                        'Identify Actuators',
                        'Identify Sensors',
                        'Classify observability type'
                    ],
                    starterCode: 'P: ???\nE: ???\nA: ???\nS: ???\nObservability: ???',
                    concepts: ['PEAS', 'Agent Design', 'Classification']
                }
            }
        ]
    },

    // =============================================
    // ACT 2: UNINFORMED SEARCH (Week 3)
    // =============================================
    {
        id: 1,
        title: 'Uninformed Search',
        subtitle: 'Week 3: BFS, DFS, UCS',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'ai2-level1',
                actId: 1,
                levelNumber: 1,
                title: 'Breadth-First Search',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-2-1',
                        title: 'BFS Traversal',
                        description: `**CONCEPT: Breadth-First Search (BFS)**

BFS explores all nodes at depth d before moving to depth d+1.

**Properties:**
• Uses a QUEUE (FIFO)
• Complete: Yes (if b is finite)
• Optimal: Yes (if all step costs equal)
• Time: O(b^d)
• Space: O(b^d)

**Algorithm:**
1. Start at root, add to queue
2. Dequeue node, expand children
3. Add children to back of queue
4. Repeat until goal found

---

**TRACE:**
Tree: A → [B, C] (A has children B and C, left to right)

What is the BFS traversal order (first 3 nodes)?`,
                        starterCode: 'Order: A-?-?',
                        solution: 'A-B-C',
                        hints: ['BFS = level by level', 'Visit root, then all children', 'Left to right: B before C'],
                        expectedOutput: 'A-B-C',
                        concept: 'BFS'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai2-level2',
                actId: 1,
                levelNumber: 2,
                title: 'Depth-First Search',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-2-2',
                        title: 'DFS Traversal',
                        description: `**CONCEPT: Depth-First Search (DFS)**

DFS explores as deep as possible before backtracking.

**Properties:**
• Uses a STACK (LIFO)
• Complete: No (can get stuck in infinite paths)
• Optimal: No
• Time: O(b^m) where m = max depth
• Space: O(bm) - linear!

**Algorithm:**
1. Start at root, push to stack
2. Pop node, expand children
3. Push children to stack (rightmost first)
4. Repeat

---

**TRACE:**
Tree: A → [B, C] (A has children B and C)
DFS goes deep-left first.

What is the first node visited after A?`,
                        starterCode: 'After A, visit: ?',
                        solution: 'B',
                        hints: ['DFS goes deep first', 'Leftmost child explored first', 'B is the left child of A'],
                        expectedOutput: 'B',
                        concept: 'DFS'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai2-level3',
                actId: 1,
                levelNumber: 3,
                title: 'Uniform Cost Search',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-2-3',
                        title: 'UCS Expansion',
                        description: `**CONCEPT: Uniform Cost Search (UCS)**

UCS expands the node with the LOWEST PATH COST so far.

**Properties:**
• Uses a PRIORITY QUEUE ordered by g(n)
• g(n) = cost from start to node n
• Complete: Yes (if step cost ≥ ε > 0)
• Optimal: Yes!

**Key Insight:**
Unlike BFS (which uses number of steps), UCS uses actual path cost.

---

**QUESTION:**
Uniform Cost Search always expands the node with the lowest ___?

(Hint: What does g(n) represent?)`,
                        starterCode: 'Lowest what?',
                        solution: 'Path Cost g(n)',
                        hints: ['g(n) = cost from start', 'Not depth, not heuristic', 'The actual accumulated cost'],
                        expectedOutput: 'Path Cost g(n)',
                        concept: 'UCS'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai2-level4',
                actId: 1,
                levelNumber: 4,
                title: 'Iterative Deepening',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-2-4',
                        title: 'IDS Space Complexity',
                        description: `**CONCEPT: Iterative Deepening Search (IDS)**

IDS combines BFS completeness with DFS space efficiency.

**Algorithm:**
1. Do DFS to depth 0
2. Do DFS to depth 1
3. Do DFS to depth 2
4. ... until goal found

**Properties:**
• Complete: Yes
• Optimal: Yes (if step costs equal)
• Time: O(b^d) - same as BFS!
• Space: O(bd) - same as DFS!

The "wasted" re-expansion is only O(b/(b-1)) overhead.

---

**QUESTION:**
What is the SPACE complexity of Iterative Deepening Search?`,
                        starterCode: 'O(?)',
                        solution: 'O(bd)',
                        hints: ['Same as DFS space', 'Only stores current path', 'Linear in depth'],
                        expectedOutput: 'O(bd)',
                        concept: 'IDS'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai2-level5',
                actId: 1,
                levelNumber: 5,
                title: 'Bidirectional Search',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-2-5',
                        title: 'Bidirectional Complexity',
                        description: `**CONCEPT: Bidirectional Search**

Search simultaneously from start AND goal, meet in the middle.

**Key Insight:**
• Normal BFS: O(b^d)
• Bidirectional: O(b^(d/2)) + O(b^(d/2)) = O(2 × b^(d/2))

If d=10 and b=10:
• BFS: 10^10 = 10 billion
• Bidirectional: 2 × 10^5 = 200,000

**Requirements:**
• Need to generate predecessors
• Efficient check for intersection

---

**QUESTION:**
Bidirectional search reduces time complexity from O(b^d) to ___?`,
                        starterCode: 'O(?)',
                        solution: 'O(b^(d/2))',
                        hints: ['Meet in the middle', 'Depth is halved in exponent', 'Two searches of half depth'],
                        expectedOutput: 'O(b^(d/2))',
                        concept: 'Bidirectional'
                    }
                ],
                project: undefined
            }
        ]
    },

    // =============================================
    // ACT 3: INFORMED SEARCH (Week 4)
    // =============================================
    {
        id: 2,
        title: 'Informed Search',
        subtitle: 'Week 4: Heuristics & A*',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'ai3-level1',
                actId: 2,
                levelNumber: 1,
                title: 'Admissible Heuristics',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-3-1',
                        title: 'Admissibility Check',
                        description: `**CONCEPT: Admissible Heuristics**

A heuristic h(n) is **admissible** if it NEVER OVERESTIMATES the true cost to goal.

**Definition:**
0 ≤ h(n) ≤ h*(n) for all n
where h*(n) = true optimal cost

**Example - 8-puzzle:**
• h1 = Misplaced tiles (admissible)
• h2 = Manhattan distance (admissible)

**Why it matters:**
Admissible heuristics guarantee A* finds optimal solution.

---

**SCENARIO:**
True distance to goal = 10

• h1 estimates 8
• h2 estimates 12

Which heuristic is ADMISSIBLE?`,
                        starterCode: 'h1 or h2? (answer with the number)',
                        solution: '8',
                        hints: ['Admissible = never overestimates', '8 ≤ 10 ✓', '12 > 10 ✗'],
                        expectedOutput: '8',
                        concept: 'Admissibility'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai3-level2',
                actId: 2,
                levelNumber: 2,
                title: 'A* Search',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-3-2',
                        title: 'A* Evaluation Function',
                        description: `**CONCEPT: A* Search**

A* uses both path cost AND heuristic estimate.

**Evaluation Function:**
f(n) = g(n) + h(n)

• g(n) = actual cost from start to n
• h(n) = estimated cost from n to goal
• f(n) = estimated total cost through n

**Properties:**
• Complete: Yes
• Optimal: Yes (if h is admissible)
• Optimally Efficient: No other algorithm expands fewer nodes

---

**QUESTION:**
A* minimizes f(n) = ___?

(Write the formula)`,
                        starterCode: 'f(n) = ?',
                        solution: 'g(n) + h(n)',
                        hints: ['Combines two components', 'Actual cost + estimated cost', 'g = past, h = future estimate'],
                        expectedOutput: 'g(n) + h(n)',
                        concept: 'A* Search'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai3-level3',
                actId: 2,
                levelNumber: 3,
                title: 'Consistency',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-3-3',
                        title: 'Consistent Heuristics',
                        description: `**CONCEPT: Consistent (Monotonic) Heuristics**

A heuristic is **consistent** if:
h(n) ≤ c(n, a, n') + h(n')

where c(n, a, n') is the step cost.

**In words:**
Estimated cost from n ≤ step to n' + estimated cost from n'

**Key Property:**
• Consistency ⟹ Admissibility
• Consistency allows GRAPH-SEARCH to be optimal
• With consistency, f-values never decrease along path

---

**QUESTION:**
For A* GRAPH SEARCH to be optimal, the heuristic must be ___?`,
                        starterCode: 'What property?',
                        solution: 'Consistent',
                        hints: ['Also called monotonic', 'Stronger than admissible', 'Required for graph search optimality'],
                        expectedOutput: 'Consistent',
                        concept: 'Consistency'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai3-level4',
                actId: 2,
                levelNumber: 4,
                title: 'Heuristic Dominance',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-3-4',
                        title: 'Dominance',
                        description: `**CONCEPT: Heuristic Dominance**

If h2(n) ≥ h1(n) for all n, and both are admissible:
**h2 dominates h1**

**Why Dominance Matters:**
• Higher heuristic = more informed
• Fewer nodes expanded
• Faster search

**Example - 8-puzzle:**
• h1 = misplaced tiles
• h2 = Manhattan distance
• h2 ≥ h1 always, so h2 dominates

---

**QUESTION:**
If h2 ≥ h1 for all nodes, and both are admissible, which heuristic is BETTER for A*?`,
                        starterCode: 'h1 or h2?',
                        solution: 'h2',
                        hints: ['Higher = more informed', 'Closer to true cost', 'Expands fewer nodes'],
                        expectedOutput: 'h2',
                        concept: 'Dominance'
                    }
                ],
                project: {
                    id: 'ai-proj-3',
                    title: '8-Puzzle Heuristics',
                    description: 'Compare Manhattan Distance vs Misplaced Tiles on a sample 8-puzzle state.',
                    requirements: [
                        'Calculate h1 (misplaced tiles)',
                        'Calculate h2 (Manhattan distance)',
                        'Prove h2 ≥ h1',
                        'Which expands fewer nodes?'
                    ],
                    starterCode: 'State: [1,2,3,4,_,6,7,5,8]\nGoal: [1,2,3,4,5,6,7,8,_]\n\nh1 = ?\nh2 = ?',
                    concepts: ['Heuristics', 'Dominance', 'A*']
                }
            }
        ]
    },

    // =============================================
    // ACT 4: LOCAL SEARCH (Week 5)
    // =============================================
    {
        id: 3,
        title: 'Local Search',
        subtitle: 'Week 5: Hill Climbing & Genetic',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'ai4-level1',
                actId: 3,
                levelNumber: 1,
                title: 'Hill Climbing',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-4-1',
                        title: 'Hill Climbing Decision',
                        description: `**CONCEPT: Hill Climbing**

Hill Climbing = "Greedy Local Search"

**Algorithm:**
1. Start with current state
2. Look at all neighbors
3. Move to neighbor with BEST value
4. If no neighbor is better → STOP (local maximum)

**Problems:**
• Local maxima (stuck at non-optimal peak)
• Ridges (hard to traverse)
• Plateaus (flat areas)

---

**SCENARIO:**
Current state value = 10
Neighbor values = [8, 9]

Does hill climbing MOVE or STOP?`,
                        starterCode: 'Move or Stop?',
                        solution: 'Stop',
                        hints: ['Hill climbing only moves to BETTER neighbors', 'Both neighbors (8,9) < current (10)', 'No improvement available'],
                        expectedOutput: 'Stop',
                        concept: 'Hill Climbing'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai4-level2',
                actId: 3,
                levelNumber: 2,
                title: 'Simulated Annealing',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-4-2',
                        title: 'Temperature Effect',
                        description: `**CONCEPT: Simulated Annealing**

Inspired by metal cooling process.

**Key Idea:**
Allow "bad" moves with some probability to escape local maxima.

**Temperature T controls randomness:**
• High T → More random moves (exploration)
• Low T → Fewer random moves (exploitation)
• T → 0 → Becomes pure hill climbing

**Probability of accepting worse move:**
P = e^(ΔE/T)

---

**QUESTION:**
HIGH temperature makes random (bad) moves MORE or LESS likely?`,
                        starterCode: 'More or Less?',
                        solution: 'More',
                        hints: ['High T = high randomness', 'Early exploration phase', 'e^(ΔE/T) is larger when T is large'],
                        expectedOutput: 'More',
                        concept: 'Simulated Annealing'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai4-level3',
                actId: 3,
                levelNumber: 3,
                title: 'Genetic Algorithms',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-4-3',
                        title: 'Crossover Operation',
                        description: `**CONCEPT: Genetic Algorithms**

Inspired by biological evolution.

**Components:**
1. **Population:** Set of candidate solutions
2. **Fitness Function:** Evaluates each individual
3. **Selection:** Choose parents (fitness-proportional)
4. **Crossover:** Combine two parents → children
5. **Mutation:** Random changes

**Crossover Example:**
Parent1: [1,2,3,4,5]
Parent2: [6,7,8,9,0]
Child:   [1,2,8,9,0] (split at position 2)

---

**QUESTION:**
Combining two parent solutions to create offspring is called ___?`,
                        starterCode: 'Operation name?',
                        solution: 'Crossover',
                        hints: ['Like biological reproduction', 'Combines genetic material', 'Creates hybrid solutions'],
                        expectedOutput: 'Crossover',
                        concept: 'Genetic Algorithms'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai4-level4',
                actId: 3,
                levelNumber: 4,
                title: 'Local Beam Search',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-4-4',
                        title: 'Beam Search Name',
                        description: `**CONCEPT: Local Beam Search**

**Idea:** Track k states instead of 1.

**Algorithm:**
1. Start with k random states
2. Generate ALL successors of all k states
3. Keep the best k successors
4. Repeat

**Difference from random restarts:**
• States share information
• Quickly abandons unfruitful searches
• Can still get stuck if k states cluster

**Stochastic Beam Search:**
Select k successors probabilistically (not just best k).

---

**QUESTION:**
Tracking k states simultaneously at each level is called ___ Search.`,
                        starterCode: 'What kind of Search?',
                        solution: 'Local Beam',
                        hints: ['k parallel states', 'Like a "beam" of light', 'Not random restart'],
                        expectedOutput: 'Local Beam',
                        concept: 'Beam Search'
                    }
                ],
                project: undefined
            }
        ]
    },

    // =============================================
    // ACT 5: ADVERSARIAL SEARCH (Week 6)
    // =============================================
    {
        id: 4,
        title: 'Adversarial Search',
        subtitle: 'Week 6: Games & Minimax',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'ai5-level1',
                actId: 4,
                levelNumber: 1,
                title: 'Minimax',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-5-1',
                        title: 'MAX Player Choice',
                        description: `**CONCEPT: Minimax Algorithm**

Two players: MAX (us) and MIN (opponent)

**Rules:**
• MAX wants highest value
• MIN wants lowest value
• Assume opponent plays optimally

**Algorithm:**
MINIMAX(state) =
  UTILITY(state)           if terminal
  max(MINIMAX(children))   if MAX's turn
  min(MINIMAX(children))   if MIN's turn

---

**SCENARIO:**
It's MAX's turn.
Available moves lead to values: [3, 12, 8]

Which value does MAX choose?`,
                        starterCode: 'MAX picks: ?',
                        solution: '12',
                        hints: ['MAX wants maximum', '12 is the highest', 'Simple maximization'],
                        expectedOutput: '12',
                        concept: 'Minimax'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai5-level2',
                actId: 4,
                levelNumber: 2,
                title: 'Alpha-Beta Pruning',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-5-2',
                        title: 'Pruning Decision',
                        description: `**CONCEPT: Alpha-Beta Pruning**

Optimization of minimax - prune branches that can't affect decision.

**Variables:**
• α = best already explored for MAX (highest)
• β = best already explored for MIN (lowest)

**Pruning Rules:**
• At MAX node: if value ≥ β, prune (MIN won't choose this)
• At MIN node: if value ≤ α, prune (MAX won't choose this)

**Key Insight:**
If you found a guaranteed good move, and the opponent has a better alternative elsewhere, no need to keep looking.

---

**QUESTION:**
You found a move giving you 10 points. Opponent's best reply elsewhere gives you 8 points.
Do you PRUNE (stop exploring) the current branch?`,
                        starterCode: 'Yes or No?',
                        solution: 'Yes',
                        hints: ['Opponent prefers the 8-point path', 'This 10 branch will never be chosen', 'Prune = skip further exploration'],
                        expectedOutput: 'Yes',
                        concept: 'Alpha-Beta'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai5-level3',
                actId: 4,
                levelNumber: 3,
                title: 'Evaluation Functions',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-5-3',
                        title: 'Why Evaluation?',
                        description: `**CONCEPT: Evaluation Functions**

**Problem:** Can't search to terminal states in complex games.

**Solution:** Cut off search at depth d, use EVALUATION FUNCTION.

**Eval(s) should:**
• Return same result as utility for terminal states
• Be fast to compute
• Strongly correlate with winning probability

**Chess Example:**
Eval = MaterialValue + PieceActivity + PawnStructure + KingSafety

---

**QUESTION:**
We use evaluation functions when we cannot reach the ___?`,
                        starterCode: 'Cannot reach what?',
                        solution: 'Terminal State',
                        hints: ['Game over state', 'Win/loss/draw', 'Too deep to reach'],
                        expectedOutput: 'Terminal State',
                        concept: 'Evaluation'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai5-level4',
                actId: 4,
                levelNumber: 4,
                title: 'Chance Nodes',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-5-4',
                        title: 'Expectiminimax',
                        description: `**CONCEPT: Games with Chance**

**Problem:** Games like Backgammon have dice rolls.

**Solution:** Expectiminimax adds CHANCE nodes.

**Node Types:**
• MAX nodes: maximize
• MIN nodes: minimize  
• CHANCE nodes: compute EXPECTED VALUE

**Formula for chance node:**
ExpectiValue = Σ P(outcome) × Value(outcome)

---

**QUESTION:**
Expectiminimax adds ___ nodes to handle dice rolls and randomness.`,
                        starterCode: 'What kind of nodes?',
                        solution: 'Chance',
                        hints: ['Probability-weighted average', 'Random outcomes', 'Expected value calculation'],
                        expectedOutput: 'Chance',
                        concept: 'Expectiminimax'
                    }
                ],
                project: undefined
            }
        ]
    },

    // =============================================
    // ACT 6: CSP (Week 7)
    // =============================================
    {
        id: 5,
        title: 'Constraint Satisfaction',
        subtitle: 'Week 7: CSP & Arc Consistency',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'ai6-level1',
                actId: 5,
                levelNumber: 1,
                title: 'CSP Definition',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-6-1',
                        title: 'Variable vs Constraint',
                        description: `**CONCEPT: Constraint Satisfaction Problems**

CSP consists of:
• **Variables:** X = {X1, X2, ..., Xn}
• **Domains:** D = {D1, D2, ..., Dn}
• **Constraints:** C = set of constraints

**Example - Map Coloring:**
Variables: WA, NT, SA, Q, NSW, V, T
Domain: {Red, Green, Blue}
Constraints: Adjacent regions ≠ same color

**Constraint:** WA ≠ NT means "WA and NT must be different colors"

---

**QUESTION:**
"WA ≠ NT" is a (Variable/Constraint)?`,
                        starterCode: 'Variable or Constraint?',
                        solution: 'Constraint',
                        hints: ['It defines a restriction', 'Not a thing to assign', 'A rule between variables'],
                        expectedOutput: 'Constraint',
                        concept: 'CSP Basics'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai6-level2',
                actId: 5,
                levelNumber: 2,
                title: 'MRV Heuristic',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-6-2',
                        title: 'Minimum Remaining Values',
                        description: `**CONCEPT: MRV (Minimum Remaining Values)**

**Question:** Which variable to assign next?

**MRV Heuristic:** Choose variable with FEWEST legal values remaining.

**Why it works:**
• Fail-first strategy
• Detect failures early
• Smaller search tree

**Example:**
• X1 has domain {R, G, B} (3 values)
• X2 has domain {R} (1 value)
→ Choose X2 first (if R fails, fail fast!)

---

**QUESTION:**
MRV assigns the variable with the (Fewest/Most) legal values remaining?`,
                        starterCode: 'Fewest or Most?',
                        solution: 'Fewest',
                        hints: ['Fail-first strategy', 'Minimum Remaining Values', 'Smallest domain first'],
                        expectedOutput: 'Fewest',
                        concept: 'MRV'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai6-level3',
                actId: 5,
                levelNumber: 3,
                title: 'Arc Consistency',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-6-3',
                        title: 'Arc Consistency Check',
                        description: `**CONCEPT: Arc Consistency (AC-3)**

An arc X→Y is consistent if:
For EVERY value x in X's domain,
there EXISTS some value y in Y's domain
satisfying the constraint.

**AC-3 Algorithm:**
1. Add all arcs to queue
2. For each arc, remove inconsistent values
3. If domain changes, re-add affected arcs
4. If any domain becomes empty → NO SOLUTION

---

**QUESTION:**
If variable X has no value consistent with any value of Y, then X is ___?`,
                        starterCode: 'X is what?',
                        solution: 'Inconsistent',
                        hints: ['No valid assignment possible', 'Arc is not consistent', 'Will lead to failure'],
                        expectedOutput: 'Inconsistent',
                        concept: 'Arc Consistency'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai6-level4',
                actId: 5,
                levelNumber: 4,
                title: 'LCV Heuristic',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-6-4',
                        title: 'Least Constraining Value',
                        description: `**CONCEPT: LCV (Least Constraining Value)**

**Question:** Which VALUE to try first?

**LCV Heuristic:** Choose value that rules out FEWEST choices for neighbors.

**Why it works:**
• Leave options open
• More likely to find solution
• Succeed-first strategy

**Contrast with MRV:**
• MRV: fail-first (variable selection)
• LCV: succeed-first (value selection)

---

**QUESTION:**
LCV chooses the value that rules out the (Fewest/Most) values in neighboring variables?`,
                        starterCode: 'Fewest or Most?',
                        solution: 'Fewest',
                        hints: ['Leave maximum flexibility', 'Least Constraining', 'Preserve options'],
                        expectedOutput: 'Fewest',
                        concept: 'LCV'
                    }
                ],
                project: undefined
            }
        ]
    },

    // =============================================
    // ACT 7: LOGICAL AGENTS (Week 9)
    // =============================================
    {
        id: 6,
        title: 'Logical Agents',
        subtitle: 'Week 9: Propositional Logic',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'ai7-level1',
                actId: 6,
                levelNumber: 1,
                title: 'Entailment',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-7-1',
                        title: 'Understanding Entailment',
                        description: `**CONCEPT: Entailment**

**Definition:**
KB |= α (KB entails α) means:
In EVERY model where KB is true, α must also be true.

**Key Insight:**
• Entailment is about truth preservation
• If the knowledge base is true, the conclusion MUST be true
• Notation: KB |= α

**Example:**
KB: "If it rains, the ground is wet. It is raining."
α: "The ground is wet"
KB |= α ✓

---

**QUESTION:**
If KB is true, then α must be true. This relationship is called:
KB |= α — TRUE or FALSE?`,
                        starterCode: 'True or False?',
                        solution: 'True',
                        hints: ['This is the definition of entailment', '|= means entails', 'Truth is preserved'],
                        expectedOutput: 'True',
                        concept: 'Entailment'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai7-level2',
                actId: 6,
                levelNumber: 2,
                title: 'Modus Ponens',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-7-2',
                        title: 'Inference Rule',
                        description: `**CONCEPT: Modus Ponens**

**The most important inference rule:**

If P → Q (P implies Q)
and P is true,
then Q is true.

**In symbols:**
P → Q, P
─────────
    Q

**Example:**
P: "It is raining"
P → Q: "If raining, ground is wet"
Therefore: Q = "Ground is wet"

---

**QUESTION:**
Given: P → Q (If P then Q)
Given: P is true

What can we conclude?`,
                        starterCode: 'Conclusion?',
                        solution: 'Q is true',
                        hints: ['Modus Ponens', 'If P then Q, P is true...', 'Q follows'],
                        expectedOutput: 'Q is true',
                        concept: 'Modus Ponens'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai7-level3',
                actId: 6,
                levelNumber: 3,
                title: 'Resolution',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-7-3',
                        title: 'Resolution Rule',
                        description: `**CONCEPT: Resolution**

**Resolution Rule:**
If we have (A ∨ B) and (¬B ∨ C),
we can derive (A ∨ C).

**How it works:**
• B and ¬B cancel out
• Remaining literals combine

**In symbols:**
(A ∨ B), (¬B ∨ C)
──────────────────
      (A ∨ C)

**Why powerful:**
Resolution is a complete inference method for propositional logic.

---

**QUESTION:**
Given: (A ∨ B) AND (¬B ∨ C)
Resolution produces: ___?`,
                        starterCode: 'Result?',
                        solution: 'A OR C',
                        hints: ['B and ¬B cancel', 'Combine remaining literals', 'A ∨ C'],
                        expectedOutput: 'A OR C',
                        concept: 'Resolution'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai7-level4',
                actId: 6,
                levelNumber: 4,
                title: 'CNF',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-7-4',
                        title: 'Conjunctive Normal Form',
                        description: `**CONCEPT: Conjunctive Normal Form (CNF)**

**CNF Structure:**
Conjunction (AND) of clauses
Each clause is disjunction (OR) of literals

**Example CNF:**
(A ∨ B) ∧ (¬B ∨ C) ∧ (¬A ∨ D)

**Why CNF?**
• Resolution requires CNF
• Any sentence can be converted to CNF
• Standard form for SAT solvers

**Conversion steps:**
1. Eliminate ↔
2. Eliminate →
3. Push ¬ inward (De Morgan's)
4. Distribute ∨ over ∧

---

**QUESTION:**
Resolution inference requires sentences in ___ Normal Form.`,
                        starterCode: 'What Normal Form?',
                        solution: 'Conjunctive',
                        hints: ['CNF = Conjunctive Normal Form', 'AND of ORs', 'Required for resolution'],
                        expectedOutput: 'Conjunctive',
                        concept: 'CNF'
                    }
                ],
                project: undefined
            }
        ]
    },

    // =============================================
    // ACT 8: FIRST ORDER LOGIC (Week 10)
    // =============================================
    {
        id: 7,
        title: 'First Order Logic',
        subtitle: 'Week 10: Quantifiers & FOL',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'ai8-level1',
                actId: 7,
                levelNumber: 1,
                title: 'Universal Quantifier',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-8-1',
                        title: 'For All Symbol',
                        description: `**CONCEPT: Universal Quantifier**

**"For All" = ∀**

**Usage:**
∀x P(x) means "P(x) is true for ALL values of x"

**Example:**
"All humans are mortal"
∀x Human(x) → Mortal(x)

**Semantics:**
∀x P(x) is TRUE iff P(x) is true for every object x in the domain.

---

**QUESTION:**
What symbol represents "For All"?`,
                        starterCode: 'Symbol?',
                        solution: '∀',
                        hints: ['Universal quantifier', 'Upside-down A', 'For all x...'],
                        expectedOutput: '∀',
                        concept: 'Universal Quantifier'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai8-level2',
                actId: 7,
                levelNumber: 2,
                title: 'Existential Quantifier',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-8-2',
                        title: 'There Exists Symbol',
                        description: `**CONCEPT: Existential Quantifier**

**"There Exists" = ∃**

**Usage:**
∃x P(x) means "P(x) is true for AT LEAST ONE value of x"

**Example:**
"Someone loves pizza"
∃x Loves(x, Pizza)

**Semantics:**
∃x P(x) is TRUE iff P(x) is true for at least one object x.

**Duality:**
∀x P(x) ≡ ¬∃x ¬P(x)
∃x P(x) ≡ ¬∀x ¬P(x)

---

**QUESTION:**
What symbol represents "There Exists"?`,
                        starterCode: 'Symbol?',
                        solution: '∃',
                        hints: ['Existential quantifier', 'Backwards E', 'There exists x...'],
                        expectedOutput: '∃',
                        concept: 'Existential Quantifier'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai8-level3',
                actId: 7,
                levelNumber: 3,
                title: 'FOL Translation',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-8-3',
                        title: 'English to FOL',
                        description: `**CONCEPT: FOL Translation**

**Pattern for "Everyone":**
"Everyone [property]"
→ ∀x [Property](x)

**Examples:**
• "Everyone is happy" → ∀x Happy(x)
• "Everyone loves someone" → ∀x ∃y Loves(x, y)
• "Someone loves everyone" → ∃x ∀y Loves(x, y)

**Be careful with quantifier order!**
∀x ∃y is different from ∃y ∀x

---

**QUESTION:**
Translate: "Everyone loves IceCream"

(Use predicate Loves(person, thing))`,
                        starterCode: 'FOL: ?',
                        solution: '∀x Loves(x, IceCream)',
                        hints: ['Everyone = ∀x', 'Loves is the predicate', 'IceCream is the object'],
                        expectedOutput: '∀x Loves(x, IceCream)',
                        concept: 'FOL Translation'
                    }
                ],
                project: undefined
            },
            {
                id: 'ai8-level4',
                actId: 7,
                levelNumber: 4,
                title: 'Uniqueness',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'ai-8-4',
                        title: 'Exactly One',
                        description: `**CONCEPT: Expressing Uniqueness**

**"Exactly one x satisfies P" requires TWO parts:**

1. **Existence:** ∃x P(x)
   (At least one exists)

2. **Uniqueness:** ∀y (P(y) → y = x)
   (Any other satisfying y must equal x)

**Full Pattern:**
∃x (P(x) ∧ ∀y (P(y) → y = x))

**Example:**
"There is exactly one king"
∃x (King(x) ∧ ∀y (King(y) → y = x))

---

**QUESTION:**
"Exactly one" requires ∃x AND ___?

(Complete the uniqueness condition)`,
                        starterCode: 'AND what?',
                        solution: '∀y (Condition(y) => x=y)',
                        hints: ['Forces uniqueness', 'Any other y must equal x', 'Universal quantifier over y'],
                        expectedOutput: '∀y (Condition(y) => x=y)',
                        concept: 'Uniqueness'
                    }
                ],
                project: {
                    id: 'ai-proj-8',
                    title: 'FOL Knowledge Base',
                    description: 'Build a knowledge base for a simple family domain.',
                    requirements: [
                        'Define Parent(x, y), Sibling(x, y), Grandparent(x, y)',
                        'Write rules for deduzione',
                        'Translate: "Every parent has a child"',
                        'Translate: "Siblings share a parent"'
                    ],
                    starterCode: '// Family Domain FOL\n// Parent(x, y) = x is parent of y\n\n// Rule: Grandparent\n∀x ∀y ∀z (Parent(x,y) ∧ Parent(y,z)) → Grandparent(x,z)',
                    concepts: ['FOL', 'Knowledge Bases', 'Inference']
                }
            }
        ]
    }
];
