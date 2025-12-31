import { Act } from './gameStore';

// =============================================
// EXCEL DUNGEON - Complete Game Curriculum
// Data-Driven Excel Mastery
// By Qutaiba W. Mantfaji
// =============================================

export const EXCEL_CURRICULUM: Act[] = [
    // =============================================
    // ACT 0: THE GRID (Navigation & Shortcuts)
    // =============================================
    {
        id: 0,
        title: 'The Grid',
        subtitle: 'Navigation & Shortcuts',
        unlocked: true,
        completed: false,
        levels: [
            {
                id: 'excel0-level1',
                actId: 0,
                levelNumber: 1,
                title: 'The Selection',
                unlocked: true,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-0-1',
                        title: 'The Selection',
                        description: 'You have 20 rows of sales data. Use Ctrl+Shift+Down to select all rows instantly. What is the SUM of all values in the Sales column?',
                        starterCode: `Rep\tRegion\tSales
Alice\tNorth\t5200
Bob\tSouth\t4800
Carol\tEast\t6100
Dan\tWest\t3900
Eve\tNorth\t5500
Frank\tSouth\t4200
Grace\tEast\t7200
Henry\tWest\t3600
Ivy\tNorth\t5800
Jack\tSouth\t4500
Kate\tEast\t6800
Leo\tWest\t4100
Mia\tNorth\t5300
Noah\tSouth\t4700
Olivia\tEast\t6500
Pete\tWest\t3800
Quinn\tNorth\t5600
Rose\tSouth\t4400
Sam\tEast\t6300
Tina\tWest\t4000`,
                        solution: '102300',
                        hints: ['Select the Sales column (C2:C21)', 'Use =SUM() or check the status bar', 'Total is 102300'],
                        expectedOutput: '102300',
                        concept: 'Keyboard Shortcuts'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel0-level2',
                actId: 0,
                levelNumber: 2,
                title: 'The Fill Handle',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-0-2',
                        title: 'The Fill Handle',
                        description: 'Start with 1/1/2025. Drag the fill handle down to create 100 consecutive dates. What is the date in the 100th cell?',
                        starterCode: `Date
1/1/2025`,
                        solution: '4/10/2025',
                        hints: ['Select the cell with the date', 'Hover over the bottom-right corner (fill handle)', 'Drag down 99 rows'],
                        expectedOutput: '4/10/2025',
                        concept: 'Fill Handle'
                    }
                ],
                project: {
                    id: 'excel-proj-0',
                    title: 'The Clean Up',
                    description: 'This report has blank rows scattered throughout. Use "Go To Special > Blanks" to select and delete all blank rows. What is the final row count?',
                    requirements: [
                        'Select the data range',
                        'Press Ctrl+G or F5 for Go To',
                        'Click Special > Blanks',
                        'Right-click > Delete Row',
                        'Count remaining rows'
                    ],
                    starterCode: `ID\tName\tSales
1\tAlice\t5000
\t\t
2\tBob\t6000
\t\t
\t\t
3\tCarol\t7500
4\tDan\t4200
\t\t
5\tEve\t8000`,
                    concepts: ['Go To Special', 'Delete Rows', 'Data Cleaning']
                }
            }
        ]
    },

    // =============================================
    // ACT 1: THE OPERATOR (Basic Math & Stats)
    // =============================================
    {
        id: 1,
        title: 'The Operator',
        subtitle: 'Basic Math & Stats',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel1-level1',
                actId: 1,
                levelNumber: 1,
                title: 'The Summation',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-1-1',
                        title: 'The Summation',
                        description: 'Calculate the total of all monthly expenses using =SUM(). What is the total?',
                        starterCode: `Month\tExpense
Jan\t1200
Feb\t1350
Mar\t980
Apr\t1100
May\t1450
Jun\t1280`,
                        solution: '7360',
                        hints: ['In an empty cell, type =SUM(', 'Select the expense range B2:B7', 'Press Enter'],
                        expectedOutput: '7360',
                        concept: 'SUM Function'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel1-level2',
                actId: 1,
                levelNumber: 2,
                title: 'The Average',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-1-2',
                        title: 'The Average',
                        description: 'Find the average of all test scores using =AVERAGE(). Round to 2 decimals.',
                        starterCode: `Student\tScore
Alice\t85
Bob\t92
Carol\t78
Dan\t88
Eve\t95
Frank\t72`,
                        solution: '85',
                        hints: ['Use =AVERAGE(B2:B7)', 'The result is the mean of all scores'],
                        expectedOutput: '85',
                        concept: 'AVERAGE Function'
                    }
                ],
                project: {
                    id: 'excel-proj-1',
                    title: 'The Invoice',
                    description: 'Calculate the total for each line item (Qty × Price), then sum all line totals. What is the final invoice total?',
                    requirements: [
                        'Create formula: Qty * Price for each row',
                        'Drag formula down',
                        'Sum the totals column',
                        'Enter the grand total'
                    ],
                    starterCode: `Item\tQty\tPrice\tTotal
Widget A\t5\t25.00\t
Widget B\t10\t15.50\t
Gadget X\t3\t99.00\t
Gadget Y\t8\t45.00\t
Service Z\t2\t150.00\t`,
                    concepts: ['Multiplication', 'SUM', 'Invoice Calculation']
                }
            }
        ]
    },

    // =============================================
    // ACT 2: THE ARCHITECT (Cell Referencing)
    // =============================================
    {
        id: 2,
        title: 'The Architect',
        subtitle: 'Cell Referencing ($)',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel2-level1',
                actId: 2,
                levelNumber: 1,
                title: 'Relative Reference',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-2-1',
                        title: 'Relative Reference',
                        description: 'Add Column A and Column B. Drag the formula down. What is the sum of all results?',
                        starterCode: `A\tB\tTotal
10\t5\t
20\t8\t
30\t12\t
40\t15\t
50\t20\t`,
                        solution: '210',
                        hints: ['In C2 type =A2+B2', 'Drag down to fill all rows', 'Sum column C'],
                        expectedOutput: '210',
                        concept: 'Relative Reference'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel2-level2',
                actId: 2,
                levelNumber: 2,
                title: 'Absolute Reference ($)',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-2-2',
                        title: 'Absolute Reference',
                        description: 'Calculate tax for each price. Tax rate (10%) is in cell D1. Use $D$1 so the reference stays fixed. What is the total tax?',
                        starterCode: `Price\tTax\t\tTax Rate
100\t\t\t0.10
250\t\t\t
75\t\t\t
500\t\t\t
150\t\t\t`,
                        solution: '107.50',
                        hints: ['In B2 type =A2*$D$1', 'The $ locks the reference', 'Drag down and sum'],
                        expectedOutput: '107.50',
                        concept: 'Absolute Reference'
                    }
                ],
                project: {
                    id: 'excel-proj-2',
                    title: 'The Multiplication Table',
                    description: 'Create a 5×5 multiplication table using mixed references. Use $A2*B$1 so row and column headers lock correctly. What is the sum of the entire grid?',
                    requirements: [
                        'Row headers: 1-5 in column A',
                        'Column headers: 1-5 in row 1',
                        'Formula: =$A2*B$1 (mixed reference)',
                        'Drag across and down',
                        'Sum the entire 5×5 grid'
                    ],
                    starterCode: `\t1\t2\t3\t4\t5
1\t\t\t\t\t
2\t\t\t\t\t
3\t\t\t\t\t
4\t\t\t\t\t
5\t\t\t\t\t`,
                    concepts: ['Mixed Reference', 'Multiplication Table', 'Grid Formulas']
                }
            }
        ]
    },

    // =============================================
    // ACT 3: THE LOGIC GATE (IF, AND, OR)
    // =============================================
    {
        id: 3,
        title: 'The Logic Gate',
        subtitle: 'IF, AND, OR',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel3-level1',
                actId: 3,
                levelNumber: 1,
                title: 'The Pass/Fail',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-3-1',
                        title: 'The Pass/Fail',
                        description: 'If score > 70, show "Pass", else "Fail". How many students passed?',
                        starterCode: `Student\tScore\tResult
Alice\t85\t
Bob\t65\t
Carol\t72\t
Dan\t58\t
Eve\t91\t
Frank\t70\t`,
                        solution: '3',
                        hints: ['Formula: =IF(B2>70,"Pass","Fail")', 'Drag down for all students', 'Count the "Pass" results'],
                        expectedOutput: '3',
                        concept: 'IF Function'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel3-level2',
                actId: 3,
                levelNumber: 2,
                title: 'The Nested Logic',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-3-2',
                        title: 'The Nested Logic',
                        description: 'Categorize by age: <18="Child", 18-65="Adult", >65="Senior". How many Adults?',
                        starterCode: `Name\tAge\tCategory
Tom\t12\t
Sara\t35\t
Mike\t68\t
Lisa\t45\t
John\t17\t
Mary\t72\t
Pete\t28\t`,
                        solution: '4',
                        hints: ['Use nested IF: =IF(B2<18,"Child",IF(B2>65,"Senior","Adult"))', 'Drag down', 'Count "Adult"'],
                        expectedOutput: '4',
                        concept: 'Nested IF'
                    }
                ],
                project: {
                    id: 'excel-proj-3',
                    title: 'The Bonus Calculator',
                    description: 'Sales reps get $500 bonus IF Sales > 10000 AND Attendance > 90%. What is the total bonus payout?',
                    requirements: [
                        'Use =IF(AND(B2>10000,C2>0.9),500,0)',
                        'Drag formula down for all reps',
                        'Sum the bonus column'
                    ],
                    starterCode: `Rep\tSales\tAttendance\tBonus
Alice\t15000\t95%\t
Bob\t8000\t88%\t
Carol\t12000\t92%\t
Dan\t20000\t85%\t
Eve\t11000\t91%\t`,
                    concepts: ['IF', 'AND', 'Bonus Logic']
                }
            }
        ]
    },

    // =============================================
    // ACT 4: THE TEXT SMITH (Cleaning Data)
    // =============================================
    {
        id: 4,
        title: 'The Text Smith',
        subtitle: 'Cleaning Data',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel4-level1',
                actId: 4,
                levelNumber: 1,
                title: 'The Extraction',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-4-1',
                        title: 'The Extraction',
                        description: 'Extract just the number from "ID-XXX". Sum all the extracted numbers.',
                        starterCode: `Code\tNumber
ID-500\t
ID-501\t
ID-502\t
ID-503\t
ID-504\t`,
                        solution: '2510',
                        hints: ['Use =VALUE(RIGHT(A2,3)) or =VALUE(MID(A2,4,3))', 'RIGHT gets last N characters', 'VALUE converts text to number'],
                        expectedOutput: '2510',
                        concept: 'RIGHT/MID Functions'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel4-level2',
                actId: 4,
                levelNumber: 2,
                title: 'The Glue',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-4-2',
                        title: 'The Glue',
                        description: 'Combine First Name and Last Name into "First Last" format. How many characters total in all full names combined?',
                        starterCode: `First\tLast\tFull Name
John\tDoe\t
Jane\tSmith\t
Bob\tJohnson\t
Alice\tWilliams\t`,
                        solution: '51',
                        hints: ['Use =A2&" "&B2 or =TEXTJOIN(" ",TRUE,A2,B2)', 'Then sum LEN() of all full names'],
                        expectedOutput: '51',
                        concept: 'CONCATENATE/TEXTJOIN'
                    }
                ],
                project: {
                    id: 'excel-proj-4',
                    title: 'The Email Generator',
                    description: 'Generate professional emails: "first.last@company.com" in lowercase. How many emails have more than 20 characters?',
                    requirements: [
                        'Combine: first.last@company.com',
                        'Use LOWER() to make lowercase',
                        'Formula: =LOWER(A2&"."&B2&"@company.com")',
                        'Count emails > 20 chars'
                    ],
                    starterCode: `First\tLast\tEmail
John\tDoe\t
Jane\tSmith\t
Robert\tJohnson\t
Alice\tWilliams\t
Mike\tBrown\t`,
                    concepts: ['LOWER', 'CONCATENATE', 'Email Generation']
                }
            }
        ]
    },

    // =============================================
    // ACT 5: THE DETECTIVE (Lookup Functions)
    // =============================================
    {
        id: 5,
        title: 'The Detective',
        subtitle: 'Lookup Functions',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel5-level1',
                actId: 5,
                levelNumber: 1,
                title: 'VLOOKUP',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-5-1',
                        title: 'VLOOKUP',
                        description: 'Look up prices from the price table. What is the total cost of all items?',
                        starterCode: `Order List\t\t\tPrice Table
ProductID\tPrice\t\tID\tPrice
P001\t\t\t\tP001\t25.00
P003\t\t\t\tP002\t15.00
P002\t\t\t\tP003\t35.00
P001\t\t\t\tP004\t50.00`,
                        solution: '120',
                        hints: ['=VLOOKUP(A2,$E$2:$F$5,2,FALSE)', 'Lock the table range with $', 'Sum all looked-up prices'],
                        expectedOutput: '120',
                        concept: 'VLOOKUP'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel5-level2',
                actId: 5,
                levelNumber: 2,
                title: 'XLOOKUP',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-5-2',
                        title: 'XLOOKUP',
                        description: 'Use XLOOKUP to find department for each employee ID. How many work in "Engineering"?',
                        starterCode: `Employee\tDept\t\tMaster Table
E101\t\t\t\tID\tDepartment
E103\t\t\t\tE101\tSales
E102\t\t\t\tE102\tEngineering
E104\t\t\t\tE103\tMarketing
\t\t\t\tE104\tEngineering`,
                        solution: '2',
                        hints: ['=XLOOKUP(A2,$E$2:$E$5,$F$2:$F$5)', 'XLOOKUP can look left (unlike VLOOKUP)', 'Count "Engineering"'],
                        expectedOutput: '2',
                        concept: 'XLOOKUP'
                    }
                ],
                project: {
                    id: 'excel-proj-5',
                    title: 'The Order Form',
                    description: 'Pull Customer Name and City from the Customer Master sheet for each order. What city appears most often?',
                    requirements: [
                        'Use XLOOKUP or VLOOKUP',
                        'Pull Name from Customer Master',
                        'Pull City from Customer Master',
                        'Count which city appears most'
                    ],
                    starterCode: `Orders\t\t\t\tCustomer Master
OrderID\tCustID\tName\tCity\t\tCustID\tName\tCity
1001\tC01\t\t\t\tC01\tAcme Corp\tNew York
1002\tC03\t\t\t\tC02\tBeta Inc\tChicago
1003\tC01\t\t\t\tC03\tGamma LLC\tNew York
1004\tC02\t\t\t\tC04\tDelta Co\tBoston`,
                    concepts: ['XLOOKUP', 'Multi-column Lookup', 'Reference Tables']
                }
            }
        ]
    },

    // =============================================
    // ACT 6: THE AGGREGATOR (SUMIFS, COUNTIFS)
    // =============================================
    {
        id: 6,
        title: 'The Aggregator',
        subtitle: 'SUMIFS & COUNTIFS',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel6-level1',
                actId: 6,
                levelNumber: 1,
                title: 'Conditional Count',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-6-1',
                        title: 'Conditional Count',
                        description: 'Count Engineers in the NY office using COUNTIFS.',
                        starterCode: `Name\tRole\tOffice
John\tEngineer\tNY
Jane\tDesigner\tLA
Bob\tEngineer\tNY
Alice\tEngineer\tLA
Mike\tDesigner\tNY
Sara\tEngineer\tNY`,
                        solution: '3',
                        hints: ['=COUNTIFS(B:B,"Engineer",C:C,"NY")', 'First criteria: Role = Engineer', 'Second criteria: Office = NY'],
                        expectedOutput: '3',
                        concept: 'COUNTIFS'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel6-level2',
                actId: 6,
                levelNumber: 2,
                title: 'Conditional Sum',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-6-2',
                        title: 'Conditional Sum',
                        description: 'Sum sales for "Product A" in "Q1" using SUMIFS.',
                        starterCode: `Date\tProduct\tQuarter\tSales
1/15/25\tProduct A\tQ1\t5000
2/10/25\tProduct B\tQ1\t3000
3/05/25\tProduct A\tQ1\t4500
4/20/25\tProduct A\tQ2\t6000
5/15/25\tProduct B\tQ2\t2500`,
                        solution: '9500',
                        hints: ['=SUMIFS(D:D,B:B,"Product A",C:C,"Q1")', 'Sum range first, then criteria pairs'],
                        expectedOutput: '9500',
                        concept: 'SUMIFS'
                    }
                ],
                project: {
                    id: 'excel-proj-6',
                    title: 'The Dashboard Data',
                    description: 'Create a summary table showing Total Sales by Region. Which region has the highest sales?',
                    requirements: [
                        'Use SUMIFS for each region',
                        'Create summary: North, South, East, West',
                        'Find the highest region'
                    ],
                    starterCode: `Date\tRegion\tProduct\tSales
1/1/25\tNorth\tWidget\t1200
1/2/25\tSouth\tGadget\t800
1/3/25\tEast\tWidget\t1500
1/4/25\tWest\tGadget\t600
1/5/25\tNorth\tGadget\t900
1/6/25\tSouth\tWidget\t1100
1/7/25\tEast\tGadget\t1300
1/8/25\tWest\tWidget\t700
1/9/25\tNorth\tWidget\t1400
1/10/25\tSouth\tGadget\t950
1/11/25\tEast\tWidget\t1600
1/12/25\tWest\tGadget\t550`,
                    concepts: ['SUMIFS', 'Summary Tables', 'Dashboard Prep']
                }
            }
        ]
    },

    // =============================================
    // ACT 7: THE PIVOT FORTRESS (Pivot Tables)
    // =============================================
    {
        id: 7,
        title: 'The Pivot Fortress',
        subtitle: 'Pivot Tables',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel7-level1',
                actId: 7,
                levelNumber: 1,
                title: 'The Summary',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-7-1',
                        title: 'The Summary',
                        description: 'Create a Pivot Table showing Total Sales by Sales Rep. Who has the highest sales?',
                        starterCode: `Date\tRep\tProduct\tSales
1/5/25\tAlice\tWidget\t2500
1/8/25\tBob\tGadget\t3200
1/12/25\tAlice\tGadget\t1800
1/15/25\tCarol\tWidget\t4100
1/20/25\tBob\tWidget\t2900`,
                        solution: 'Carol',
                        hints: ['Insert > PivotTable', 'Drag "Rep" to Rows', 'Drag "Sales" to Values', 'Find highest'],
                        expectedOutput: 'Carol',
                        concept: 'Pivot Table Basics'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel7-level2',
                actId: 7,
                levelNumber: 2,
                title: 'The Grouping',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-7-2',
                        title: 'The Grouping',
                        description: 'Group daily dates by Month in the Pivot Table. What is the total sales for "March"?',
                        starterCode: `Date\tSales
1/5/2025\t1000
1/20/2025\t1500
2/10/2025\t2000
2/25/2025\t1800
3/5/2025\t2200
3/15/2025\t2500
3/28/2025\t1900`,
                        solution: '6600',
                        hints: ['Create Pivot with Date in Rows', 'Right-click date > Group', 'Select "Months"', 'Find March total'],
                        expectedOutput: '6600',
                        concept: 'Pivot Grouping'
                    }
                ],
                project: {
                    id: 'excel-proj-7',
                    title: 'The Slicer',
                    description: 'Add a Country slicer to the Pivot Table. Filter for "Japan". What is the Grand Total visible?',
                    requirements: [
                        'Create Pivot Table',
                        'Insert Slicer (Analyze > Insert Slicer)',
                        'Select "Country" field',
                        'Click "Japan" in slicer',
                        'Read Grand Total'
                    ],
                    starterCode: `Date\tCountry\tProduct\tSales
1/1/25\tUSA\tWidget\t5000
1/2/25\tJapan\tGadget\t8000
1/3/25\tGermany\tWidget\t4500
1/4/25\tJapan\tWidget\t7500
1/5/25\tUSA\tGadget\t3000`,
                    concepts: ['Pivot Tables', 'Slicers', 'Interactive Filtering']
                }
            }
        ]
    },

    // =============================================
    // ACT 8: THE VISUALIZER (Charts & Formatting)
    // =============================================
    {
        id: 8,
        title: 'The Visualizer',
        subtitle: 'Charts & Conditional Formatting',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel8-level1',
                actId: 8,
                levelNumber: 1,
                title: 'The Heatmap',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-8-1',
                        title: 'The Heatmap',
                        description: 'Apply Color Scale conditional formatting to scores. How many cells are red (low scores, below 60)?',
                        starterCode: `Student\tScore
Alice\t92
Bob\t45
Carol\t78
Dan\t55
Eve\t88
Frank\t38
Grace\t70`,
                        solution: '3',
                        hints: ['Select score range', 'Home > Conditional Formatting > Color Scales', 'Count the red cells (lowest values)'],
                        expectedOutput: '3',
                        concept: 'Conditional Formatting'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel8-level2',
                actId: 8,
                levelNumber: 2,
                title: 'The Sparkline',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-8-2',
                        title: 'The Sparkline',
                        description: 'Insert Line Sparklines for each product row. Which product has an upward trend?',
                        starterCode: `Product\tJan\tFeb\tMar\tApr\tMay\tSparkline
Widget\t100\t120\t90\t130\t150\t
Gadget\t200\t180\t160\t140\t120\t
Gizmo\t50\t60\t70\t80\t90\t`,
                        solution: 'Gizmo',
                        hints: ['Select cell G2', 'Insert > Sparklines > Line', 'Select data range B2:F2', 'Look for upward trend'],
                        expectedOutput: 'Gizmo',
                        concept: 'Sparklines'
                    }
                ],
                project: {
                    id: 'excel-proj-8',
                    title: 'The Pareto Chart',
                    description: 'Create a Pareto chart (Combo: Bars + Cumulative Line) for defect analysis. What % do the top 2 defects represent?',
                    requirements: [
                        'Sort defects by count descending',
                        'Calculate cumulative percentage',
                        'Insert Combo Chart',
                        'Add top 2 defect percentages'
                    ],
                    starterCode: `Defect Type\tCount\tCumulative %
Scratch\t45\t
Dent\t30\t
Color\t15\t
Size\t7\t
Other\t3\t`,
                    concepts: ['Combo Chart', 'Pareto Analysis', 'Quality Control']
                }
            }
        ]
    },

    // =============================================
    // ACT 9: THE ALCHEMIST (Power Query)
    // =============================================
    {
        id: 9,
        title: 'The Alchemist',
        subtitle: 'Power Query',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel9-level1',
                actId: 9,
                levelNumber: 1,
                title: 'The Unpivot',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-9-1',
                        title: 'The Unpivot',
                        description: 'Transform this wide table (months as columns) into tall format (Month column). How many rows in the result?',
                        starterCode: `Product\tJan\tFeb\tMar
Widget\t100\t120\t150
Gadget\t200\t180\t220
Gizmo\t50\t60\t70`,
                        solution: '9',
                        hints: ['Data > Get Data > From Table', 'Select month columns', 'Transform > Unpivot Columns', '3 products × 3 months = 9 rows'],
                        expectedOutput: '9',
                        concept: 'Unpivot'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel9-level2',
                actId: 9,
                levelNumber: 2,
                title: 'The Merge',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-9-2',
                        title: 'The Merge',
                        description: 'Merge Sales table with Cost table to calculate Profit Margin. What is the average margin %?',
                        starterCode: `Sales Table\t\tCost Table
Product\tRevenue\t\tProduct\tCost
Widget\t1000\t\tWidget\t600
Gadget\t1500\t\tGadget\t900
Gizmo\t800\t\tGizmo\t400`,
                        solution: '40',
                        hints: ['Power Query > Merge Queries', 'Join on Product', 'Add column: (Revenue-Cost)/Revenue', 'Average the margins'],
                        expectedOutput: '40',
                        concept: 'Merge Queries'
                    }
                ],
                project: {
                    id: 'excel-proj-9',
                    title: 'The Automator',
                    description: 'Combine 3 CSV files from a folder into one master table. What is the total row count?',
                    requirements: [
                        'Data > Get Data > From Folder',
                        'Select folder with CSV files',
                        'Combine and Edit in Power Query',
                        'Load to worksheet',
                        'Count total rows'
                    ],
                    starterCode: `File1.csv: 500 rows
File2.csv: 750 rows
File3.csv: 350 rows

Combine all into one table.`,
                    concepts: ['Power Query', 'Combine Files', 'ETL']
                }
            }
        ]
    },

    // =============================================
    // ACT 10: THE DATA SCIENTIST (Analysis)
    // =============================================
    {
        id: 10,
        title: 'The Data Scientist',
        subtitle: 'Analysis ToolPak',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel10-level1',
                actId: 10,
                levelNumber: 1,
                title: 'Correlation',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-10-1',
                        title: 'Correlation',
                        description: 'Calculate the correlation coefficient between Ad Spend and Sales. Round to 2 decimals.',
                        starterCode: `Month\tAd Spend\tSales
Jan\t1000\t5000
Feb\t1500\t6200
Mar\t2000\t7800
Apr\t1200\t5500
May\t2500\t9000
Jun\t1800\t7000`,
                        solution: '0.98',
                        hints: ['Use =CORREL(B2:B7,C2:C7)', 'Or Data > Data Analysis > Correlation', 'Strong positive correlation near 1'],
                        expectedOutput: '0.98',
                        concept: 'CORREL Function'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel10-level2',
                actId: 10,
                levelNumber: 2,
                title: 'Regression',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-10-2',
                        title: 'Regression',
                        description: 'Run linear regression on House Size vs Price. What is the R-Square value (2 decimals)?',
                        starterCode: `Size (sqft)\tPrice ($)
1000\t150000
1500\t220000
2000\t310000
2500\t380000
3000\t465000`,
                        solution: '0.99',
                        hints: ['Data > Data Analysis > Regression', 'Y Range: Price', 'X Range: Size', 'Look for R Square in output'],
                        expectedOutput: '0.99',
                        concept: 'Regression Analysis'
                    }
                ],
                project: {
                    id: 'excel-proj-10',
                    title: 'The Forecast',
                    description: 'Use Excels Forecast Sheet feature to predict Month 13 revenue. What is the forecasted value?',
                    requirements: [
                        'Select Date and Revenue columns',
                        'Data > Forecast Sheet',
                        'Set forecast end to Month 13',
                        'Note the predicted value'
                    ],
                    starterCode: `Month\tRevenue
1\t10000
2\t12000
3\t11500
4\t14000
5\t13500
6\t16000
7\t15500
8\t18000
9\t17500
10\t20000
11\t19500
12\t22000`,
                    concepts: ['Forecast Sheet', 'Time Series', 'Prediction']
                }
            }
        ]
    },

    // =============================================
    // ACT 11: THE AUTOMATOR (Macros/VBA)
    // =============================================
    {
        id: 11,
        title: 'The Automator',
        subtitle: 'Macros & VBA',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel11-level1',
                actId: 11,
                levelNumber: 1,
                title: 'The Macro Recorder',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-11-1',
                        title: 'The Macro Recorder',
                        description: 'Record a macro that formats a table with Yellow fill. What is the ColorIndex for Yellow?',
                        starterCode: `Steps to Record a Macro:
1. View > Macros > Record Macro
2. Name it "FormatYellow"
3. Select your data range
4. Home > Fill Color > Yellow
5. Stop Recording
6. View the VBA code (Alt+F11)

What ColorIndex is used for Yellow?`,
                        solution: '6',
                        hints: ['Developer > Record Macro', 'Yellow is ColorIndex = 6', 'View recorded code in VBA editor'],
                        expectedOutput: '6',
                        concept: 'Macro Recording'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel11-level2',
                actId: 11,
                levelNumber: 2,
                title: 'The Editor',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-11-2',
                        title: 'The VBA Editor',
                        description: 'Edit the VBA code to change the fill color from Yellow (6) to Red (3). What line do you modify?',
                        starterCode: `Sub FormatYellow()
    Range("A1:D10").Select
    With Selection.Interior
        .Pattern = xlSolid
        .PatternColorIndex = xlAutomatic
        .Color = 65535
        .ColorIndex = 6
    End With
End Sub

Change ColorIndex from 6 to 3 for Red.
What is the new ColorIndex value?`,
                        solution: '3',
                        hints: ['ColorIndex = 6 is Yellow', 'ColorIndex = 3 is Red', 'Just change the number'],
                        expectedOutput: '3',
                        concept: 'VBA Editing'
                    }
                ],
                project: {
                    id: 'excel-proj-11',
                    title: 'The Auto-Formatter',
                    description: 'Create a VBA macro that auto-formats any sales report: Bold headers, currency format, alternating row colors.',
                    requirements: [
                        'Create Sub AutoFormat()',
                        'Bold row 1 (headers)',
                        'Apply currency format to Sales column',
                        'Apply alternating row colors',
                        'Run the macro on sample data'
                    ],
                    starterCode: `Sub AutoFormat()
    ' Bold headers
    Rows(1).Font.Bold = True
    
    ' Currency format on column C
    Columns("C").NumberFormat = "$#,##0.00"
    
    ' Alternating colors (complete this)
    
End Sub`,
                    concepts: ['VBA', 'Macros', 'Automation']
                }
            }
        ]
    },

    // =============================================
    // ACT 12: THE OPTIMIZER (Solver & Goal Seek)
    // =============================================
    {
        id: 12,
        title: 'The Optimizer',
        subtitle: 'Solver & Goal Seek',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel12-level1',
                actId: 12,
                levelNumber: 1,
                title: 'Goal Seek',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-12-1',
                        title: 'Goal Seek',
                        description: 'Revenue is currently 500 (Price × Quantity). Use Goal Seek to find the Price needed to reach Revenue = 1000. Keep Quantity = 10.',
                        starterCode: `Price\tQuantity\tRevenue
50\t10\t=A2*B2

Current Revenue: 500
Goal: 1000
What Price is needed?

Steps:
1. Data > What-If Analysis > Goal Seek
2. Set cell: C2 (Revenue)
3. To value: 1000
4. By changing cell: A2 (Price)`,
                        solution: '100',
                        hints: ['Goal Seek is under What-If Analysis', 'Change Price to hit target Revenue', 'Price must double'],
                        expectedOutput: '100',
                        concept: 'Goal Seek'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel12-level2',
                actId: 12,
                levelNumber: 2,
                title: 'Solver',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'excel-12-2',
                        title: 'Solver Optimization',
                        description: 'Maximize Profit by changing Price and Quantity. Constraint: Quantity must be < 100. What is the maximum Profit achievable?',
                        starterCode: `Variables:
Price\tQuantity
20\t50

Formulas:
Revenue = Price × Quantity
Cost = 10 × Quantity
Profit = Revenue - Cost

Constraints:
- Quantity < 100
- Price >= 5
- Quantity >= 0

Steps:
1. Data > Solver
2. Set Objective: Profit cell (Max)
3. By Changing: Price, Quantity
4. Add Constraints
5. Solve`,
                        solution: '990',
                        hints: ['Enable Solver Add-in first', 'Set objective cell to Profit', 'Add constraint for Quantity < 100'],
                        expectedOutput: '990',
                        concept: 'Solver'
                    }
                ],
                project: {
                    id: 'excel-proj-12',
                    title: 'The Production Planner',
                    description: 'Use Solver to optimize a production mix. Maximize profit while respecting machine hours and material constraints.',
                    requirements: [
                        'Products A, B, C with different profits',
                        'Machine hours constraint: 100 max',
                        'Material constraint: 50 units max',
                        'All quantities >= 0',
                        'Find optimal production mix'
                    ],
                    starterCode: `Product\tProfit\tMachine Hrs\tMaterial\tQuantity
A\t$50\t2\t1\t
B\t$80\t3\t2\t
C\t$60\t1\t3\t

Constraints:
Total Machine Hours <= 100
Total Material <= 50
All Quantities >= 0

Objective: Maximize Total Profit`,
                    concepts: ['Solver', 'Linear Programming', 'Optimization']
                }
            }
        ]
    },

    // =============================================
    // ACT 13: THE DYNAMIC DASHBOARD (CFO Mode) 📊
    // =============================================
    {
        id: 13,
        title: 'The Dynamic Dashboard',
        subtitle: 'CFO Mode - Visual Engineering',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel13-level1',
                actId: 13,
                levelNumber: 1,
                title: 'The Control Cell',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'dash-1',
                        title: 'The Control Cell',
                        description: '📊 DYNAMIC DASHBOARD: Build a report that changes based on a control cell.\n\nCell C1 contains "2024". Write a SUMIF formula that sums Sales only for that year.\n\nWhen C1 changes to "2025", your formula should automatically update!',
                        starterCode: `Control Cell: C1 = 2024

Year\tSales
2024\t50000
2024\t60000
2025\t70000
2025\t80000

Write formula in D10:
=SUMIF(A:A, C1, B:B)

What is the result when C1 = "2024"?`,
                        solution: '110000',
                        hints: ['SUMIF sums values that match criteria', 'Reference C1 for the year filter', 'The formula automatically updates when C1 changes'],
                        expectedOutput: '110000',
                        concept: 'Dynamic References'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel13-level2',
                actId: 13,
                levelNumber: 2,
                title: 'The Dropdown Filter',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'dash-2',
                        title: 'The Dropdown Filter',
                        description: '📊 DYNAMIC DASHBOARD: Create a dropdown menu that filters an entire report.\n\nCreate a Data Validation dropdown in C1 with options: "All", "North", "South".\n\nWhat menu path creates Data Validation?',
                        starterCode: `Steps:
1. Select cell C1
2. Go to Data tab
3. Click Data Validation
4. Allow: List
5. Source: All,North,South

What is the menu path?
(Answer format: Tab > Button)`,
                        solution: 'Data > Data Validation',
                        hints: ['It\'s in the Data tab', 'Look for Validation options', 'Full path: Data > Data Validation'],
                        expectedOutput: 'Data > Data Validation',
                        concept: 'Data Validation'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel13-level3',
                actId: 13,
                levelNumber: 3,
                title: 'The INDIRECT Function',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'dash-3',
                        title: 'The INDIRECT Function',
                        description: '📊 DYNAMIC DASHBOARD: Use INDIRECT to make cell references dynamic.\n\nCell A1 = "B5". Cell B5 = 100.\n\nWhat does =INDIRECT(A1) return?',
                        starterCode: `A1 contains the text "B5"
B5 contains the number 100

Formula: =INDIRECT(A1)

INDIRECT converts text to a cell reference!
What value does this formula return?`,
                        solution: '100',
                        hints: ['INDIRECT converts text to reference', 'A1 contains "B5" as text', 'So INDIRECT(A1) = the value in B5'],
                        expectedOutput: '100',
                        concept: 'INDIRECT'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel13-level4',
                actId: 13,
                levelNumber: 4,
                title: 'The Named Ranges',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'dash-4',
                        title: 'The Named Ranges',
                        description: '📊 DYNAMIC DASHBOARD: Use Named Ranges for cleaner formulas.\n\nCreate a named range "Sales2024" for B2:B10.\n\nNow your formula becomes =SUM(Sales2024) instead of =SUM(B2:B10)!\n\nWhat keyboard shortcut opens the Name Manager?',
                        starterCode: `To create Named Range:
1. Select cells B2:B10
2. Type name in Name Box (left of formula bar)
3. Or use Name Manager

What is the keyboard shortcut for Name Manager?`,
                        solution: 'Ctrl+F3',
                        hints: ['It involves Ctrl key', 'F3 is for names', 'Ctrl+F3 opens Name Manager'],
                        expectedOutput: 'Ctrl+F3',
                        concept: 'Named Ranges'
                    }
                ],
                project: {
                    id: 'excel-proj-13',
                    title: 'The Executive Dashboard',
                    description: 'Build a complete interactive dashboard with dropdown filters, dynamic charts, and KPI cards.',
                    requirements: [
                        'Year selector dropdown (2023, 2024, 2025)',
                        'Region selector dropdown (All, North, South, East, West)',
                        'Total Sales KPI that updates with filters',
                        'Chart that changes based on selections',
                        'Use Named Ranges for clean formulas'
                    ],
                    starterCode: `Dashboard Layout:
[Year: ▼2024]  [Region: ▼All]

┌──────────────┐  ┌──────────────┐
│ Total Sales  │  │ Avg Order    │
│   $XXX,XXX   │  │   $X,XXX     │
└──────────────┘  └──────────────┘

[Dynamic Chart Here]`,
                    concepts: ['Dynamic References', 'Data Validation', 'SUMIFS', 'Named Ranges']
                }
            }
        ]
    },

    // =============================================
    // ACT 14: THE MONTE CARLO (Risk Simulation) 🎲
    // =============================================
    {
        id: 14,
        title: 'The Monte Carlo',
        subtitle: 'Risk Simulation',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'excel14-level1',
                actId: 14,
                levelNumber: 1,
                title: 'The Random Generator',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'mc-1',
                        title: 'The Random Generator',
                        description: '🎲 MONTE CARLO: Simulate random outcomes.\n\n=RAND() generates a random number between 0 and 1.\n\nHow do you generate a random number between 50 and 100?',
                        starterCode: `RAND() = random between 0 and 1

To get random between MIN and MAX:
=RAND() * (MAX - MIN) + MIN

Write the formula for random between 50 and 100:`,
                        solution: '=RAND()*50+50',
                        hints: ['MAX - MIN = 100 - 50 = 50', 'Multiply RAND by the range', 'Then add the minimum'],
                        expectedOutput: '=RAND()*50+50',
                        concept: 'RAND Function'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel14-level2',
                actId: 14,
                levelNumber: 2,
                title: 'The Probability Model',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'mc-2',
                        title: 'The Probability Model',
                        description: '🎲 MONTE CARLO: Model a coin flip.\n\nIf RAND() < 0.5, it\'s Heads. Otherwise, Tails.\n\nWrite an IF formula that returns "Heads" or "Tails".',
                        starterCode: `Simulate a coin flip:
- RAND() < 0.5 → Heads (50% chance)
- RAND() >= 0.5 → Tails (50% chance)

Write the formula:`,
                        solution: '=IF(RAND()<0.5,"Heads","Tails")',
                        hints: ['Use IF with RAND condition', 'RAND()<0.5 for heads', 'Otherwise return tails'],
                        expectedOutput: '=IF(RAND()<0.5,"Heads","Tails")',
                        concept: 'Probability Modeling'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel14-level3',
                actId: 14,
                levelNumber: 3,
                title: 'The Data Table',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'mc-3',
                        title: 'The Data Table',
                        description: '🎲 MONTE CARLO: Run 100 simulations instantly!\n\nA Data Table can repeat a formula many times.\n\nWhat menu path creates a Data Table?',
                        starterCode: `Steps to create 1-Variable Data Table:
1. Set up input cell (blank)
2. Set up output formula
3. Select table range
4. Go to Data tab
5. Click What-If Analysis
6. Click Data Table

What is the full menu path?`,
                        solution: 'Data > What-If Analysis > Data Table',
                        hints: ['Start in Data tab', 'Look for What-If Analysis', 'Data Table is inside'],
                        expectedOutput: 'Data > What-If Analysis > Data Table',
                        concept: 'Data Tables'
                    }
                ],
                project: undefined
            },
            {
                id: 'excel14-level4',
                actId: 14,
                levelNumber: 4,
                title: 'The Risk Analysis',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'mc-4',
                        title: 'The Risk Analysis',
                        description: '🎲 MONTE CARLO: Calculate failure probability.\n\nYou ran 100 simulations. 7 resulted in failure.\n\nWhat is the failure probability as a percentage?',
                        starterCode: `Simulation Results:
- Total runs: 100
- Failures: 7
- Successes: 93

Probability = Failures / Total Runs
Express as percentage:`,
                        solution: '7%',
                        hints: ['7 failures out of 100 runs', 'Probability = 7/100', 'That\'s 7 percent'],
                        expectedOutput: '7%',
                        concept: 'Probability Calculation'
                    }
                ],
                project: {
                    id: 'excel-proj-14',
                    title: 'The Engine Failure Simulator',
                    description: 'Build a Monte Carlo simulation for engine failure risk analysis.',
                    requirements: [
                        'Model: Engine fails if RAND() < 0.05 (5% base rate)',
                        'Temperature factor: +2% risk per 10°C above 80°C',
                        'Run 1000 simulations using Data Table',
                        'Calculate overall failure probability',
                        'Create histogram of results'
                    ],
                    starterCode: `Engine Parameters:
Base Failure Rate: 5%
Temperature: 90°C (adds 2% risk)

Failure Model:
=IF(RAND() < (0.05 + temp_risk), "FAIL", "OK")

Run 1000 times → Count failures → Calculate %`,
                    concepts: ['Monte Carlo', 'Risk Analysis', 'Data Tables', 'Probability']
                }
            }
        ]
    }
];
