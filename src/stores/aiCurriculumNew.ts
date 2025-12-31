// AI Theory Curriculum - Complete Redesign
// Covers Weeks 2-10 with detailed content, questions, and visualization references

export interface AITopic {
    id: string;
    title: string;
    icon: string;
    concepts: AIConcept[];
    questions: AIQuestion[];
    visualization?: string; // Component name for visual
}

export interface AIConcept {
    term: string;
    definition: string;
    formula?: string;
}

export interface AIQuestion {
    id: string;
    question: string;
    answer: string;
    hint: string;
    difficulty: 'easy' | 'medium' | 'hard';
}

export const AI_CURRICULUM: AITopic[] = [
    // ==========================================
    // WEEK 2: Intelligent Agents & Uninformed Search
    // ==========================================
    {
        id: 'week-2',
        title: 'Week 2: Agents & Uninformed Search',
        icon: '🤖',
        visualization: 'AnimatedSearchTree',
        concepts: [
            {
                term: 'Rational Agent',
                definition: 'An agent that selects actions to maximize its performance measure based on its percept sequence and built-in knowledge. It perceives via sensors and acts via actuators.'
            },
            {
                term: 'PEAS Framework',
                definition: 'Performance (e.g., safety), Environment (e.g., roads), Actuators (e.g., steering), Sensors (e.g., cameras) - used to specify task environments.'
            },
            {
                term: 'Environment Types',
                definition: 'Classified by: Fully/Partially Observable, Deterministic/Stochastic, Episodic/Sequential, Static/Dynamic, Discrete/Continuous, Single/Multi-agent.'
            },
            {
                term: 'Agent Architectures',
                definition: 'Simple Reflex (condition-action), Model-Based (internal state), Goal-Based (planning), Utility-Based (maximizing happiness), Learning Agents (improve from experience).'
            },
            {
                term: 'BFS (Breadth-First Search)',
                definition: 'Explores layer by layer; finds shortest path if all step costs are equal. Memory-heavy O(b^d).'
            },
            {
                term: 'DFS (Depth-First Search)',
                definition: 'Explores deep branches first; saves memory as it only stores current path. Can go infinitely deep.'
            },
            {
                term: 'UCS (Uniform Cost Search)',
                definition: 'Expands the node with minimum path cost g(n). Finds optimal path for varying costs.',
                formula: 'g(n) = cost from start to node n'
            }
        ],
        questions: [
            {
                id: 'w2-q1',
                question: 'Define the PEAS for a medical diagnosis system.',
                answer: 'P: Accurate diagnosis, patient health. E: Hospital, patient symptoms. A: Display diagnosis, recommend treatment. S: Patient history, test results, symptoms input.',
                hint: 'Think about what success means (P), where it operates (E), what it can do (A), and what data it receives (S).',
                difficulty: 'medium'
            },
            {
                id: 'w2-q2',
                question: 'What is the difference between a stochastic and deterministic environment?',
                answer: 'Deterministic: the next state is completely determined by the current state and action. Stochastic: there is randomness/uncertainty in outcomes.',
                hint: 'Think about predictability - can you always know what happens next?',
                difficulty: 'easy'
            },
            {
                id: 'w2-q3',
                question: 'Which agent architecture uses an internal state to track parts of the world it cannot see?',
                answer: 'Model-Based Agent',
                hint: 'This agent maintains an internal "model" of the world.',
                difficulty: 'easy'
            },
            {
                id: 'w2-q4',
                question: 'When is DFS preferred over BFS?',
                answer: 'When memory is limited, as DFS only stores the current path (O(bm)) vs BFS storing all nodes at a level (O(b^d)).',
                hint: 'Think about space complexity.',
                difficulty: 'medium'
            }
        ]
    },

    // ==========================================
    // WEEK 3: Informed Search Algorithms
    // ==========================================
    {
        id: 'week-3',
        title: 'Week 3: Informed Search (A*)',
        icon: '🧭',
        visualization: 'AnimatedPathfinding',
        concepts: [
            {
                term: 'Heuristic h(n)',
                definition: 'A domain-specific hint estimating the cheapest path cost from node n to the goal. Must be admissible for A* optimality.',
                formula: 'h(n) = estimated cost to goal'
            },
            {
                term: 'Greedy Best-First Search',
                definition: 'Expands the node with lowest h(n), ignoring cost to get there. Fast but NON-OPTIMAL - may not find shortest path.'
            },
            {
                term: 'A* Search',
                definition: 'Combines actual cost g(n) and heuristic h(n). OPTIMAL if heuristic is admissible (never overestimates).',
                formula: 'f(n) = g(n) + h(n)'
            },
            {
                term: 'Admissible Heuristic',
                definition: 'A heuristic that never overestimates the true cost to reach the goal. Required for A* to be optimal.'
            }
        ],
        questions: [
            {
                id: 'w3-q1',
                question: 'If g(n) = 5 and h(n) = 3, what is the f(n) value in A*?',
                answer: '8',
                hint: 'f(n) = g(n) + h(n)',
                difficulty: 'easy'
            },
            {
                id: 'w3-q2',
                question: 'Why is Greedy Best-First Search considered non-optimal?',
                answer: 'Because it only considers the heuristic h(n) and ignores the actual cost g(n) to reach the current node, so it may choose a path that seems close to the goal but has a higher total cost.',
                hint: 'What information does Greedy ignore?',
                difficulty: 'medium'
            },
            {
                id: 'w3-q3',
                question: 'What condition makes A* guaranteed to find the shortest path?',
                answer: 'The heuristic must be admissible (never overestimates the true cost to reach the goal).',
                hint: 'Think about what property h(n) must have.',
                difficulty: 'medium'
            }
        ]
    },

    // ==========================================
    // WEEK 4: Machine Learning Fundamentals
    // ==========================================
    {
        id: 'week-4',
        title: 'Week 4: Machine Learning Basics',
        icon: '📊',
        concepts: [
            {
                term: 'Features (X)',
                definition: 'Input variables used by the model to make predictions. Also called independent variables or predictors.'
            },
            {
                term: 'Labels (y)',
                definition: 'The desired output values that the model learns to predict. Also called target or dependent variable.'
            },
            {
                term: 'Loss Function',
                definition: 'Quantifies the difference between predicted and actual values. The goal is to minimize this value.'
            },
            {
                term: 'Gradient Descent',
                definition: 'An iterative optimization algorithm that updates parameters in the direction that reduces the loss most steeply.',
                formula: 'θ = θ - α · ∇L(θ)'
            },
            {
                term: 'Generalization',
                definition: 'The ability of a model to perform accurately on new, unseen data - the ultimate goal of ML.'
            },
            {
                term: 'Overfitting',
                definition: 'When a model memorizes training data (including noise) and performs poorly on new data.'
            },
            {
                term: 'Underfitting',
                definition: 'When a model is too simple to capture the underlying patterns in the data.'
            }
        ],
        questions: [
            {
                id: 'w4-q1',
                question: 'Define "Generalization" in the context of ML.',
                answer: 'The ability of a trained model to perform accurately on new, unseen data that was not part of the training set.',
                hint: 'Think about what we really want from a model beyond just memorizing training data.',
                difficulty: 'easy'
            },
            {
                id: 'w4-q2',
                question: 'What is the explicit purpose of a loss function?',
                answer: 'To quantify/measure the difference (error) between the model\'s predictions and the actual target values, providing a single number to minimize.',
                hint: 'How do we know if our model is doing well or poorly?',
                difficulty: 'easy'
            },
            {
                id: 'w4-q3',
                question: 'How does Gradient Descent update model parameters?',
                answer: 'It calculates the gradient (derivative) of the loss function with respect to each parameter, then updates each parameter by subtracting the gradient multiplied by the learning rate.',
                hint: 'Think about moving downhill on a loss surface.',
                difficulty: 'medium'
            }
        ]
    },

    // ==========================================
    // WEEK 5: Classification & Ensemble Learning
    // ==========================================
    {
        id: 'week-5',
        title: 'Week 5: Classification & SVM',
        icon: '🎯',
        visualization: 'DecisionTreeVisual',
        concepts: [
            {
                term: 'Classification Types',
                definition: 'Binary (2 classes), Multiclass (>2 classes), Multilabel (multiple labels per instance).'
            },
            {
                term: 'Support Vector Machine (SVM)',
                definition: 'Finds a hyperplane that maximizes the margin between classes. Support vectors are the closest points to the decision boundary.',
                formula: 'wx + b = 0'
            },
            {
                term: 'Kernels',
                definition: 'Functions that transform data to higher dimensions to handle non-linear separation. Types: Linear, Polynomial, RBF (Radial Basis Function).'
            },
            {
                term: 'Decision Tree',
                definition: 'Hierarchy of if/else questions branching from Root Node to Leaf Nodes (final predictions). Easy to interpret.'
            },
            {
                term: 'Random Forest',
                definition: 'Ensemble of decision trees using Bootstrap Sampling (random rows) and Random Feature Selection, combining predictions via Majority Voting.'
            },
            {
                term: 'Support Vectors',
                definition: 'The training data points that lie closest to the decision boundary (hyperplane). They define the margin.'
            }
        ],
        questions: [
            {
                id: 'w5-q1',
                question: 'What are "Support Vectors" in an SVM?',
                answer: 'The training data points that lie closest to the decision boundary (hyperplane). They are the critical elements that define the margin and the position of the hyperplane.',
                hint: 'Think about which points are most important for defining the boundary.',
                difficulty: 'medium'
            },
            {
                id: 'w5-q2',
                question: 'How does a Random Forest handle a classification prediction?',
                answer: 'Each tree in the forest makes its own prediction, then the final class is determined by Majority Voting - the class predicted by the most trees wins.',
                hint: 'It\'s an ensemble - how do multiple opinions become one?',
                difficulty: 'easy'
            },
            {
                id: 'w5-q3',
                question: 'What is the purpose of the C regularization term in SVM?',
                answer: 'C controls the trade-off between maximizing the margin and minimizing classification errors. High C = fewer errors (may overfit), Low C = larger margin (may underfit).',
                hint: 'It balances two competing goals.',
                difficulty: 'hard'
            }
        ]
    },

    // ==========================================
    // WEEK 6: Unsupervised Learning
    // ==========================================
    {
        id: 'week-6',
        title: 'Week 6: Clustering',
        icon: '🔵',
        visualization: 'AnimatedKMeans',
        concepts: [
            {
                term: 'Clustering',
                definition: 'Grouping similar unlabeled data points together. No predefined labels - the algorithm discovers structure.'
            },
            {
                term: 'K-Means Algorithm',
                definition: '1) Initialize k centroids randomly. 2) Assign each point to nearest centroid. 3) Update centroids by averaging assigned points. 4) Repeat until convergence.'
            },
            {
                term: 'Euclidean Distance',
                definition: 'The straight-line distance between two points, used by K-Means to assign points to clusters.',
                formula: 'd = √[(x₂-x₁)² + (y₂-y₁)²]'
            },
            {
                term: 'Hierarchical Clustering',
                definition: 'Creates a tree of nested clusters (dendrogram). Can be agglomerative (bottom-up) or divisive (top-down).'
            },
            {
                term: 'Agglomerative Clustering',
                definition: 'Bottom-up approach: start with each point as its own cluster, merge closest pairs until one cluster remains.'
            },
            {
                term: 'Dendrogram',
                definition: 'A tree diagram showing the hierarchical relationship between clusters. Height represents distance/dissimilarity at merge.'
            }
        ],
        questions: [
            {
                id: 'w6-q1',
                question: 'Describe the four steps of the K-Means algorithm.',
                answer: '1) Initialize k centroids randomly. 2) Assign each data point to its nearest centroid using Euclidean distance. 3) Update each centroid to be the mean of all points assigned to it. 4) Repeat steps 2-3 until centroids no longer change (convergence).',
                hint: 'Initialize, Assign, Update, Repeat.',
                difficulty: 'medium'
            },
            {
                id: 'w6-q2',
                question: 'What does the height of a connection in a dendrogram represent?',
                answer: 'The distance or dissimilarity at which two clusters were merged. Higher connections mean the clusters being merged are more different from each other.',
                hint: 'Think about what it means when clusters are merged later vs earlier.',
                difficulty: 'medium'
            },
            {
                id: 'w6-q3',
                question: 'Name three applications of clustering.',
                answer: 'Customer segmentation, image compression, document grouping, anomaly detection, gene expression analysis, social network analysis.',
                hint: 'Think about where you might want to group similar things together.',
                difficulty: 'easy'
            }
        ]
    },

    // ==========================================
    // WEEK 7: Deep Learning
    // ==========================================
    {
        id: 'week-7',
        title: 'Week 7: Deep Learning',
        icon: '🧠',
        visualization: 'NeuralNetworkVisual',
        concepts: [
            {
                term: 'Neural Network Architecture',
                definition: 'Layers of neurons: Input Layer (receives data), Hidden Layers (learn features), Output Layer (produces predictions).'
            },
            {
                term: 'Weights',
                definition: 'Parameters that determine the influence of each input on a neuron\'s output. Learned during training.'
            },
            {
                term: 'Bias',
                definition: 'An additional parameter that shifts the activation function, providing flexibility for the neuron to activate even with zero inputs.'
            },
            {
                term: 'Activation Function',
                definition: 'Non-linear function applied to neuron output. Examples: ReLU (max(0,x)), Sigmoid (1/(1+e^-x)), Tanh.'
            },
            {
                term: 'Forward Propagation',
                definition: 'Data flows through the network: inputs × weights + bias → activation function → next layer. Produces a prediction.'
            },
            {
                term: 'Backpropagation',
                definition: 'Calculates the gradient of the loss with respect to each weight, then updates weights using Gradient Descent to minimize error.'
            }
        ],
        questions: [
            {
                id: 'w7-q1',
                question: 'What is the role of a bias in a neuron?',
                answer: 'The bias allows the neuron to shift its activation function, providing flexibility. It enables the neuron to output non-zero values even when all inputs are zero.',
                hint: 'Think about what happens when inputs are all zero - can the neuron still activate?',
                difficulty: 'medium'
            },
            {
                id: 'w7-q2',
                question: 'Explain the difference between Forward and Backpropagation.',
                answer: 'Forward propagation: data moves input→output to generate predictions. Backpropagation: error moves output→input to calculate gradients and update weights to reduce the error.',
                hint: 'One makes predictions, one learns from mistakes.',
                difficulty: 'medium'
            },
            {
                id: 'w7-q3',
                question: 'What are the basic units of a neural network?',
                answer: 'Neurons (nodes/units) organized into layers. Each neuron receives inputs, applies weights and bias, passes through an activation function, and outputs to the next layer.',
                hint: 'Named after brain cells.',
                difficulty: 'easy'
            }
        ]
    },

    // ==========================================
    // WEEK 9: Natural Language Processing
    // ==========================================
    {
        id: 'week-9',
        title: 'Week 9: NLP',
        icon: '📝',
        concepts: [
            {
                term: 'Tokenization',
                definition: 'Splitting text into smaller units (tokens): words, subwords, or characters.'
            },
            {
                term: 'Stemming',
                definition: 'Reducing words to their root form by removing suffixes. Crude but fast. (running → run)'
            },
            {
                term: 'Lemmatization',
                definition: 'Reducing words to their dictionary form (lemma). More accurate than stemming. (better → good)'
            },
            {
                term: 'Stopword Removal',
                definition: 'Removing common words that add little meaning (the, is, at, which).'
            },
            {
                term: 'Bag of Words (BoW)',
                definition: 'Represents text as word frequency counts. Simple but ignores word order and context.'
            },
            {
                term: 'TF-IDF',
                definition: 'Term Frequency × Inverse Document Frequency. Words common in one document but rare in the corpus get higher scores.',
                formula: 'TF-IDF = TF(t,d) × log(N/DF(t))'
            },
            {
                term: 'N-grams',
                definition: 'Sequences of n consecutive items. Uses Markov assumption: next word depends only on previous n-1 words.'
            }
        ],
        questions: [
            {
                id: 'w9-q1',
                question: 'What is the difference between Stemming and Lemmatization?',
                answer: 'Stemming removes suffixes crudely (running→runn), while Lemmatization uses dictionary knowledge to find the proper root (running→run, better→good). Lemmatization is more accurate but slower.',
                hint: 'One is crude rule-based, one uses vocabulary knowledge.',
                difficulty: 'medium'
            },
            {
                id: 'w9-q2',
                question: 'When does a word get a high TF-IDF score?',
                answer: 'When the word appears frequently in a specific document (high TF) but rarely across the entire corpus (high IDF). This indicates the word is important and distinctive for that document.',
                hint: 'Think: common locally, rare globally.',
                difficulty: 'medium'
            },
            {
                id: 'w9-q3',
                question: 'What is the main weakness of the Bag of Words model?',
                answer: 'It ignores word order and context. "Dog bites man" and "Man bites dog" would have identical representations despite opposite meanings.',
                hint: 'What information is lost when you just count words?',
                difficulty: 'easy'
            }
        ]
    },

    // ==========================================
    // WEEK 10: Reinforcement Learning
    // ==========================================
    {
        id: 'week-10',
        title: 'Week 10: Reinforcement Learning',
        icon: '🎮',
        visualization: 'AnimatedMinimaxTree',
        concepts: [
            {
                term: 'RL Components',
                definition: 'Agent (learner), Environment (world), State (situation), Action (choice), Reward (feedback signal).'
            },
            {
                term: 'Policy',
                definition: 'The agent\'s behavior function: maps states to actions. Can be deterministic or probabilistic.'
            },
            {
                term: 'Value Function',
                definition: 'Estimates long-term benefit of being in a state. Different from immediate reward.'
            },
            {
                term: 'Q-Learning',
                definition: 'Off-policy algorithm: learns optimal Q-values regardless of the policy it follows. Uses a Q-table to store state-action values.',
                formula: 'Q(S,A) ← Q(S,A) + α[R + γ max Q(S\',a) - Q(S,A)]'
            },
            {
                term: 'SARSA',
                definition: 'On-policy algorithm: learns based on actual actions taken. Safer in dangerous environments as it respects the policy.',
                formula: 'Q(S,A) ← Q(S,A) + α[R + γQ(S\',A\') - Q(S,A)]'
            },
            {
                term: 'ε-Greedy Policy',
                definition: 'Balances exploration (random actions with probability ε) and exploitation (best known action with probability 1-ε).'
            },
            {
                term: 'α (Learning Rate)',
                definition: 'How much new information overrides old. High α = fast learning but unstable.'
            },
            {
                term: 'γ (Discount Factor)',
                definition: 'How much future rewards matter vs immediate. γ=0 = greedy now, γ=1 = future matters equally.'
            }
        ],
        questions: [
            {
                id: 'w10-q1',
                question: 'Define the variables α and γ in the TD-update formula.',
                answer: 'α (alpha) is the learning rate: how much new information overrides old (0.0-1.0). γ (gamma) is the discount factor: how much future rewards are valued compared to immediate rewards (0.0-1.0).',
                hint: 'One controls learning speed, one controls future-thinking.',
                difficulty: 'medium'
            },
            {
                id: 'w10-q2',
                question: 'Why is SARSA often used when safety is a priority?',
                answer: 'SARSA is on-policy: it learns based on the actions it actually takes, including exploratory ones. This means it learns the risks of exploration and develops safer policies, unlike Q-learning which assumes optimal actions.',
                hint: 'On-policy vs off-policy: which respects what actually happens?',
                difficulty: 'hard'
            },
            {
                id: 'w10-q3',
                question: 'In ε-greedy, what happens as the epsilon rate decreases over time?',
                answer: 'The agent explores less (fewer random actions) and exploits more (chooses best known actions). This is called epsilon decay - early exploration helps discover good strategies, then the agent commits to the best ones.',
                hint: 'Think about the explore-exploit trade-off over time.',
                difficulty: 'medium'
            }
        ]
    }
];

// Helper to get week by ID
export const getWeekById = (weekId: string): AITopic | undefined => {
    return AI_CURRICULUM.find(w => w.id === weekId);
};

// Get all question IDs for a week
export const getWeekQuestionCount = (weekId: string): number => {
    const week = getWeekById(weekId);
    return week?.questions.length || 0;
};
