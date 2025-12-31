// =============================================
// CHALLENGE GENERATORS - The "Infinite" Engine
// Random question generation for dynamic learning
// =============================================

export interface GeneratedChallenge {
    question: string;
    answer: string;
    hint: string;
    tutorial: string;
}

// =============================================
// AI THEORY GENERATORS
// =============================================

export const generateHeuristicCost = (): GeneratedChallenge => {
    const a = Math.floor(Math.random() * 50) + 10; // 10-60
    const b = Math.floor(Math.random() * 5) + 2;   // 2-7
    return {
        question: `Calculate the heuristic cost: h(n) = ${a} × ${b}`,
        answer: (a * b).toString(),
        hint: `Simply multiply ${a} by ${b}. The answer is ${a * b}.`,
        tutorial: `**Heuristic Cost Tutorial:**
1. A heuristic h(n) estimates the cost from node n to the goal
2. In this case, we're given h(n) = distance × cost_per_unit
3. Calculation: ${a} × ${b} = ${a * b}`
    };
};

export const generateManhattanDistance = (): GeneratedChallenge => {
    const x1 = Math.floor(Math.random() * 10);
    const y1 = Math.floor(Math.random() * 10);
    const x2 = Math.floor(Math.random() * 10);
    const y2 = Math.floor(Math.random() * 10);
    const distance = Math.abs(x2 - x1) + Math.abs(y2 - y1);

    return {
        question: `Calculate Manhattan distance from (${x1}, ${y1}) to (${x2}, ${y2})`,
        answer: distance.toString(),
        hint: `|x2-x1| + |y2-y1| = |${x2}-${x1}| + |${y2}-${y1}| = ${Math.abs(x2 - x1)} + ${Math.abs(y2 - y1)}`,
        tutorial: `**Manhattan Distance Formula:**
1. Also called "taxicab distance" or "L1 distance"
2. Formula: |x₂ - x₁| + |y₂ - y₁|
3. You can only move horizontally or vertically (like a taxi in Manhattan)
4. Step: |${x2} - ${x1}| + |${y2} - ${y1}| = ${Math.abs(x2 - x1)} + ${Math.abs(y2 - y1)} = ${distance}`
    };
};

export const generateTreeNodes = (): GeneratedChallenge => {
    const b = Math.floor(Math.random() * 3) + 2; // 2-4
    const d = Math.floor(Math.random() * 3) + 2; // 2-4
    const total = Math.pow(b, d);

    return {
        question: `A tree has branching factor b=${b} and depth d=${d}. How many leaf nodes?`,
        answer: total.toString(),
        hint: `Formula: b^d = ${b}^${d}`,
        tutorial: `**Tree Node Calculation:**
1. Branching factor (b) = children per node
2. Depth (d) = levels from root to leaves
3. Leaf nodes at depth d = b^d
4. Calculation: ${b}^${d} = ${total}`
    };
};

export const generateMinimaxValue = (): GeneratedChallenge => {
    const values = [
        Math.floor(Math.random() * 10) + 1,
        Math.floor(Math.random() * 10) + 1,
        Math.floor(Math.random() * 10) + 1,
        Math.floor(Math.random() * 10) + 1
    ];
    const left = Math.min(values[0], values[1]);
    const right = Math.min(values[2], values[3]);
    const answer = Math.max(left, right);

    return {
        question: `Minimax: Root=MAX, Depth-1=MIN. Leaves: [${values[0]},${values[1]}] and [${values[2]},${values[3]}]. Root value?`,
        answer: answer.toString(),
        hint: `MIN picks smaller: min(${values[0]},${values[1]})=${left}, min(${values[2]},${values[3]})=${right}. MAX picks: max(${left},${right})`,
        tutorial: `**Minimax Algorithm:**
1. MAX player wants highest value
2. MIN player wants lowest value
3. Left subtree: MIN picks min(${values[0]}, ${values[1]}) = ${left}
4. Right subtree: MIN picks min(${values[2]}, ${values[3]}) = ${right}
5. Root (MAX): max(${left}, ${right}) = ${answer}`
    };
};

// =============================================
// EXCEL GENERATORS
// =============================================

export const generateSumQuestion = (): GeneratedChallenge => {
    const count = Math.floor(Math.random() * 5) + 3; // 3-7 numbers
    const numbers: number[] = [];
    for (let i = 0; i < count; i++) {
        numbers.push(Math.floor(Math.random() * 50) + 10);
    }
    const sum = numbers.reduce((a, b) => a + b, 0);
    const range = `A1:A${count}`;

    return {
        question: `Cells ${range} contain: ${numbers.join(', ')}. Write the SUM formula.`,
        answer: `=SUM(${range})`,
        hint: `Use =SUM() with the cell range ${range}`,
        tutorial: `**Excel SUM Function:**
1. SUM adds all numbers in a range
2. Syntax: =SUM(start_cell:end_cell)
3. In this case: =SUM(${range})
4. Result: ${sum}`
    };
};

export const generateAverageQuestion = (): GeneratedChallenge => {
    const count = Math.floor(Math.random() * 4) + 3; // 3-6 numbers
    const numbers: number[] = [];
    for (let i = 0; i < count; i++) {
        numbers.push(Math.floor(Math.random() * 40) + 60); // 60-100
    }
    const avg = (numbers.reduce((a, b) => a + b, 0) / count).toFixed(1);
    const range = `B1:B${count}`;

    return {
        question: `Cells ${range} contain test scores: ${numbers.join(', ')}. Write the AVERAGE formula.`,
        answer: `=AVERAGE(${range})`,
        hint: `Use =AVERAGE() with the range ${range}`,
        tutorial: `**Excel AVERAGE Function:**
1. AVERAGE calculates the mean of numbers
2. Syntax: =AVERAGE(start_cell:end_cell)
3. Formula: =AVERAGE(${range})
4. Result: ${avg}`
    };
};

export const generateCountIfQuestion = (): GeneratedChallenge => {
    const threshold = Math.floor(Math.random() * 30) + 50; // 50-80

    return {
        question: `Count cells in A1:A20 where values are greater than ${threshold}. Write the COUNTIF formula.`,
        answer: `=COUNTIF(A1:A20,">${threshold}")`,
        hint: `Use =COUNTIF(range, ">value")`,
        tutorial: `**Excel COUNTIF Function:**
1. COUNTIF counts cells matching a condition
2. Syntax: =COUNTIF(range, criteria)
3. For "greater than": use ">${threshold}"
4. Formula: =COUNTIF(A1:A20,">${threshold}")`
    };
};

// =============================================
// PYTHON GENERATORS
// =============================================

export const generateBooleanLogic = (): GeneratedChallenge => {
    const a = Math.random() > 0.5;
    const b = Math.random() > 0.5;
    const ops = ['and', 'or'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    const result = op === 'and' ? (a && b) : (a || b);

    return {
        question: `What does this evaluate to: ${a} ${op} ${b}`,
        answer: result ? 'True' : 'False',
        hint: `"${op}" returns ${op === 'and' ? 'True only if both are True' : 'True if either is True'}`,
        tutorial: `**Python Boolean Logic:**
1. "and" returns True only when BOTH operands are True
2. "or" returns True when AT LEAST ONE operand is True
3. ${a} ${op} ${b}:
   - Left: ${a}
   - Right: ${b}
   - Result: ${result ? 'True' : 'False'}`
    };
};

export const generateListSlicing = (): GeneratedChallenge => {
    const length = Math.floor(Math.random() * 5) + 5; // 5-9
    const start = Math.floor(Math.random() * 3); // 0-2
    const end = start + Math.floor(Math.random() * 3) + 2; // start+2 to start+4
    const lst = Array.from({ length }, (_, i) => i * 10);
    const result = lst.slice(start, end);

    return {
        question: `Given lst = ${JSON.stringify(lst)}, what is lst[${start}:${end}]?`,
        answer: JSON.stringify(result),
        hint: `Slice from index ${start} to ${end} (exclusive)`,
        tutorial: `**Python List Slicing:**
1. Syntax: list[start:end]
2. start is inclusive, end is exclusive
3. lst[${start}:${end}] takes elements from index ${start} up to (not including) ${end}
4. Result: ${JSON.stringify(result)}`
    };
};

export const generateModuloQuestion = (): GeneratedChallenge => {
    const a = Math.floor(Math.random() * 50) + 10;
    const b = Math.floor(Math.random() * 8) + 2;
    const result = a % b;

    return {
        question: `What is ${a} % ${b} (modulo)?`,
        answer: result.toString(),
        hint: `Modulo gives the remainder. ${a} ÷ ${b} = ${Math.floor(a / b)} remainder ${result}`,
        tutorial: `**Python Modulo Operator (%):**
1. Returns the remainder of division
2. ${a} % ${b}:
   - ${a} ÷ ${b} = ${Math.floor(a / b)} with remainder
   - Remainder: ${result}`
    };
};

// =============================================
// GENERATOR REGISTRY
// =============================================

export const GENERATORS = {
    // AI Theory
    heuristicCost: generateHeuristicCost,
    manhattanDistance: generateManhattanDistance,
    treeNodes: generateTreeNodes,
    minimax: generateMinimaxValue,

    // Excel
    excelSum: generateSumQuestion,
    excelAverage: generateAverageQuestion,
    excelCountIf: generateCountIfQuestion,

    // Python
    booleanLogic: generateBooleanLogic,
    listSlicing: generateListSlicing,
    modulo: generateModuloQuestion,
};

export type GeneratorType = keyof typeof GENERATORS;
