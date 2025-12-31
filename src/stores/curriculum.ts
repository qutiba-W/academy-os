import { Act } from './gameStore';

// =============================================
// PYTHON INSANITY - Complete Game Curriculum
// Engineering & Logic Theme
// By Qutaiba W. Mantfaji
// =============================================

export const GAME_CURRICULUM: Act[] = [
    // =============================================
    // ACT 0: THE BASICS
    // =============================================
    {
        id: 0,
        title: 'The Basics',
        subtitle: 'Print, Variables, Math',
        unlocked: true,
        completed: false,
        levels: [
            {
                id: 'act0-level1',
                actId: 0,
                levelNumber: 1,
                title: 'The First Command',
                unlocked: true,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'basics-1',
                        title: 'The First Command',
                        description: 'The system is offline. Wake it up by printing your status.',
                        starterCode: "# Print the word 'Online' below\n",
                        solution: "print('Online')",
                        hints: ['Use the print() function.', "Text must be inside quotes like 'text'."],
                        expectedOutput: 'Online',
                        concept: 'Printing Strings'
                    },
                    {
                        id: 'basics-2',
                        title: 'The Variable',
                        description: 'Data needs a home. Store the reactor temperature in a variable.',
                        starterCode: "# Create a variable named 'temp'\n# Set it to 300\n\nprint(temp)",
                        solution: "temp = 300\nprint(temp)",
                        hints: ['Variable assignment looks like: name = value', "Don't use quotes around the number."],
                        expectedOutput: '300',
                        concept: 'Variables'
                    },
                    {
                        id: 'basics-3',
                        title: 'The Calculation',
                        description: 'Calculate the Area of the panel (Length x Width).',
                        starterCode: "length = 50\nwidth = 10\n\n# Calculate area below\narea = \nprint(area)",
                        solution: "length = 50\nwidth = 10\narea = length * width\nprint(area)",
                        hints: ['Use the * symbol to multiply.', 'Refer to the variables by their names.'],
                        expectedOutput: '500',
                        concept: 'Basic Math'
                    }
                ],
                project: {
                    id: 'project-0',
                    title: 'The Temperature Converter',
                    description: 'Convert 100 degrees Celsius to Fahrenheit using the formula: (C * 1.8) + 32.',
                    requirements: ['Define variable temp_c = 100', 'Calculate temp_f using the formula', 'Print temp_f'],
                    starterCode: "# Temperature Converter\n# Formula: F = (C * 1.8) + 32\n\ntemp_c = 100\n\n# Calculate temp_f\n\n# Print the result\n",
                    concepts: ['variables', 'arithmetic', 'print']
                }
            }
        ]
    },

    // =============================================
    // ACT 1: THE LOGIC GATES (Control Flow)
    // =============================================
    {
        id: 1,
        title: 'The Logic Gates',
        subtitle: 'If/Else, While, For Loops',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act1-level1',
                actId: 1,
                levelNumber: 1,
                title: 'The Security Check',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'logic-1',
                        title: 'The Security Check',
                        description: 'Check if clearance_level > 5. If yes, print "Access Granted", else "Access Denied".',
                        starterCode: 'clearance_level = 7\n\n# Check clearance and print result\n',
                        solution: 'clearance_level = 7\nif clearance_level > 5:\n    print("Access Granted")\nelse:\n    print("Access Denied")',
                        hints: ['Use if condition:', 'Remember to indent the code block', "else: handles the 'no' case"],
                        expectedOutput: 'Access Granted',
                        concept: 'If/Else'
                    }
                ],
                project: undefined
            },
            {
                id: 'act1-level2',
                actId: 1,
                levelNumber: 2,
                title: 'The Pressure Valve',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'logic-2',
                        title: 'The Pressure Valve',
                        description: 'Create a loop that subtracts 10 from pressure while pressure > 0. Print pressure each time.',
                        starterCode: 'pressure = 50\n\n# Release pressure in a loop\n',
                        solution: 'pressure = 50\nwhile pressure > 0:\n    print(pressure)\n    pressure -= 10',
                        hints: ['while condition:', 'Subtract with pressure -= 10', 'Print inside the loop'],
                        expectedOutput: '50\n40\n30\n20\n10',
                        concept: 'While Loops'
                    }
                ],
                project: undefined
            },
            {
                id: 'act1-level3',
                actId: 1,
                levelNumber: 3,
                title: 'The Scan',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'logic-3',
                        title: 'The Scan',
                        description: 'Scan sectors 1 through 5. Iterate using a for loop and print each sector number.',
                        starterCode: '# Scan sectors 1 to 5\n',
                        solution: 'for sector in range(1, 6):\n    print(sector)',
                        hints: ['range(1, 6) gives 1,2,3,4,5', 'for variable in range():'],
                        expectedOutput: '1\n2\n3\n4\n5',
                        concept: 'For Loops'
                    }
                ],
                project: {
                    id: 'project-1',
                    title: 'The Reactor Startup',
                    description: 'Combine Input + If + Loops. If temp is low (<100), heat up by adding 10 in a loop. If temp is high (>100), cool down. When temp equals 100, print "Reactor Online".',
                    requirements: [
                        'Start with temp = 40',
                        'Use a while loop to adjust temperature',
                        'Add 10 each iteration until temp reaches 100',
                        'Print "Reactor Online" when stable'
                    ],
                    starterCode: '# Reactor Startup Sequence\ntemp = 40\ntarget = 100\n\n# Heat up the reactor\n\n# Print status when ready\n',
                    concepts: ['while_loop', 'conditionals', 'variables']
                }
            }
        ]
    },

    // =============================================
    // ACT 2: THE WAREHOUSE (Data Structures)
    // =============================================
    {
        id: 2,
        title: 'The Warehouse',
        subtitle: 'Lists, Indexing, Dictionaries',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act2-level1',
                actId: 2,
                levelNumber: 1,
                title: 'The Inventory',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'data-1',
                        title: 'The Inventory',
                        description: 'Create a list items = ["Wrench", "Battery"]. Add "Cable" to it. Print the list.',
                        starterCode: '# Create the inventory\nitems = \n\n# Add Cable\n\n# Print inventory\n',
                        solution: 'items = ["Wrench", "Battery"]\nitems.append("Cable")\nprint(items)',
                        hints: ['Lists use square brackets []', '.append() adds to the end'],
                        expectedOutput: "['Wrench', 'Battery', 'Cable']",
                        concept: 'Lists'
                    }
                ],
                project: undefined
            },
            {
                id: 'act2-level2',
                actId: 2,
                levelNumber: 2,
                title: 'The Retrieval',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'data-2',
                        title: 'The Retrieval',
                        description: 'Get the LAST item from the cargo manifest using negative indexing.',
                        starterCode: 'cargo = ["Fuel", "Oxygen", "Food", "Medical"]\n\n# Get the last item\nlast_item = \nprint(last_item)',
                        solution: 'cargo = ["Fuel", "Oxygen", "Food", "Medical"]\nlast_item = cargo[-1]\nprint(last_item)',
                        hints: ['Negative indexes count from the end', '[-1] is the last item'],
                        expectedOutput: 'Medical',
                        concept: 'Indexing'
                    }
                ],
                project: undefined
            },
            {
                id: 'act2-level3',
                actId: 2,
                levelNumber: 3,
                title: 'The Spec Sheet',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'data-3',
                        title: 'The Spec Sheet',
                        description: 'Create a dict for a robot: {"model": "T-800", "strength": 100}. Update "strength" to 150. Print the dict.',
                        starterCode: '# Create robot specs\nrobot = \n\n# Upgrade strength to 150\n\n# Print specs\n',
                        solution: 'robot = {"model": "T-800", "strength": 100}\nrobot["strength"] = 150\nprint(robot)',
                        hints: ['Dicts use curly braces {}', 'Access with dict["key"]'],
                        expectedOutput: "{'model': 'T-800', 'strength': 150}",
                        concept: 'Dictionaries'
                    }
                ],
                project: {
                    id: 'project-2',
                    title: 'The Inventory Manager',
                    description: 'Create a system to manage spaceship inventory using a dictionary.',
                    requirements: [
                        'Create inventory dict with 3 items and quantities',
                        'Add a new item "Plasma Cells": 50',
                        'Remove "Oxygen" from inventory',
                        'Check if "Fuel" exists and print result'
                    ],
                    starterCode: '# Inventory Manager\ninventory = {\n    "Fuel": 100,\n    "Oxygen": 75,\n    "Food": 200\n}\n\n# Add Plasma Cells\n\n# Remove Oxygen\n\n# Check for Fuel\n',
                    concepts: ['dictionaries', 'CRUD', 'conditionals']
                }
            },
            {
                id: 'act2-level4',
                actId: 2,
                levelNumber: 4,
                title: 'The Compression',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'data-4',
                        title: 'List Comprehensions',
                        description: 'Convert a 5-line for loop into a 1-line list creation. Double each number in nums.',
                        starterCode: '# Old way (5 lines):\nnums = [1, 2, 3, 4, 5]\ndoubled = []\nfor x in nums:\n    doubled.append(x * 2)\nprint(doubled)\n\n# New way (1 line):\n# Rewrite using list comprehension\ndoubled_new = \nprint(doubled_new)',
                        solution: 'nums = [1, 2, 3, 4, 5]\ndoubled = []\nfor x in nums:\n    doubled.append(x * 2)\nprint(doubled)\n\ndoubled_new = [x * 2 for x in nums]\nprint(doubled_new)',
                        hints: ['[expression for item in list]', 'x * 2 is the expression', 'for x in nums is the iteration'],
                        expectedOutput: '[2, 4, 6, 8, 10]\n[2, 4, 6, 8, 10]',
                        concept: 'List Comprehensions'
                    }
                ],
                project: undefined
            }
        ]
    },

    // =============================================
    // ACT 3: THE FACTORY (Functions)
    // =============================================
    {
        id: 3,
        title: 'The Factory',
        subtitle: 'Functions, Arguments, Returns',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act3-level1',
                actId: 3,
                levelNumber: 1,
                title: 'The Protocol',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'func-1',
                        title: 'The Protocol',
                        description: 'Define a function activate_shield() that prints "Shields Up". Call it.',
                        starterCode: '# Define the function\n\n\n# Call the function\n',
                        solution: 'def activate_shield():\n    print("Shields Up")\n\nactivate_shield()',
                        hints: ['def function_name():', "Don't forget to call the function"],
                        expectedOutput: 'Shields Up',
                        concept: 'Def'
                    }
                ],
                project: undefined
            },
            {
                id: 'act3-level2',
                actId: 3,
                levelNumber: 2,
                title: 'The Calculator',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'func-2',
                        title: 'The Calculator',
                        description: 'Define calc_force(mass, accel) that returns mass * accel. Test with mass=10, accel=5.',
                        starterCode: '# Define force calculator\n\n\n# Calculate force\nresult = calc_force(10, 5)\nprint(result)',
                        solution: 'def calc_force(mass, accel):\n    return mass * accel\n\nresult = calc_force(10, 5)\nprint(result)',
                        hints: ['def func(arg1, arg2):', 'return sends back the value'],
                        expectedOutput: '50',
                        concept: 'Arguments'
                    }
                ],
                project: undefined
            },
            {
                id: 'act3-level3',
                actId: 3,
                levelNumber: 3,
                title: 'The Sensor',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'func-3',
                        title: 'The Sensor',
                        description: 'Write a function is_safe(voltage) that returns True if voltage > 12, else False.',
                        starterCode: '# Define voltage sensor\n\n\n# Test sensor\nprint(is_safe(15))\nprint(is_safe(10))',
                        solution: 'def is_safe(voltage):\n    if voltage > 12:\n        return True\n    else:\n        return False\n\nprint(is_safe(15))\nprint(is_safe(10))',
                        hints: ['return True or return False', 'Can also use: return voltage > 12'],
                        expectedOutput: 'True\nFalse',
                        concept: 'Return'
                    }
                ],
                project: {
                    id: 'project-3',
                    title: 'The Physics Engine',
                    description: 'Build a physics calculation module for the game engine.',
                    requirements: [
                        'get_velocity(distance, time) → distance / time',
                        'get_momentum(mass, velocity) → mass * velocity',
                        'get_energy(mass, velocity) → 0.5 * mass * velocity^2',
                        'Test each function with sample values'
                    ],
                    starterCode: '# Physics Engine\n# v = d/t, p = mv, E = 0.5mv²\n\n# Define functions\n\n\n# Test calculations\n',
                    concepts: ['functions', 'return', 'math']
                }
            },
            {
                id: 'act3-level4',
                actId: 3,
                levelNumber: 4,
                title: 'The Anonymous',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'func-4',
                        title: 'Lambda Functions',
                        description: 'Write a nameless function to square a number using lambda. Test with 5.',
                        starterCode: '# Lambda function: one-line anonymous function\n# Syntax: lambda args: expression\n\n# Create a lambda to square a number\nsquare = \n\n# Test it\nprint(square(5))',
                        solution: 'square = lambda x: x ** 2\n\nprint(square(5))',
                        hints: ['lambda x: x ** 2', 'lambda takes args and returns expression', 'No def or return keywords needed'],
                        expectedOutput: '25',
                        concept: 'Lambda Functions'
                    },
                    {
                        id: 'func-5',
                        title: 'Lambda with Map',
                        description: 'Use lambda with map() to triple every number in a list.',
                        starterCode: 'nums = [1, 2, 3, 4, 5]\n\n# Use map with lambda to triple each number\ntripled = list(map(  ))  # Complete this\n\nprint(tripled)',
                        solution: 'nums = [1, 2, 3, 4, 5]\n\ntripled = list(map(lambda x: x * 3, nums))\n\nprint(tripled)',
                        hints: ['map(function, iterable)', 'lambda x: x * 3', 'Wrap in list() to see results'],
                        expectedOutput: '[3, 6, 9, 12, 15]',
                        concept: 'Map with Lambda'
                    }
                ],
                project: undefined
            }
        ]
    },

    // =============================================
    // ACT 4: THE BLUEPRINT (OOP - Classes)
    // =============================================
    {
        id: 4,
        title: 'The Blueprint',
        subtitle: 'Classes, Methods, __init__',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act4-level1',
                actId: 4,
                levelNumber: 1,
                title: 'The Drone',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'oop-1',
                        title: 'The Drone',
                        description: 'Define a class Drone with a class attribute battery = 100. Create an instance and print its battery.',
                        starterCode: '# Define the Drone class\n\n\n# Create instance and print battery\ndrone1 = Drone()\nprint(drone1.battery)',
                        solution: 'class Drone:\n    battery = 100\n\ndrone1 = Drone()\nprint(drone1.battery)',
                        hints: ['class ClassName:', 'Attributes are defined inside the class'],
                        expectedOutput: '100',
                        concept: 'Class'
                    }
                ],
                project: undefined
            },
            {
                id: 'act4-level2',
                actId: 4,
                levelNumber: 2,
                title: 'The Action',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'oop-2',
                        title: 'The Action',
                        description: 'Add a method fly() to Drone that reduces battery by 10 and prints remaining battery.',
                        starterCode: 'class Drone:\n    battery = 100\n    \n    # Add fly method\n\n\ndrone1 = Drone()\ndrone1.fly()\nprint(drone1.battery)',
                        solution: 'class Drone:\n    battery = 100\n    \n    def fly(self):\n        self.battery -= 10\n\ndrone1 = Drone()\ndrone1.fly()\nprint(drone1.battery)',
                        hints: ['def method(self):', 'Use self.attribute to access'],
                        expectedOutput: '90',
                        concept: 'Methods'
                    }
                ],
                project: undefined
            },
            {
                id: 'act4-level3',
                actId: 4,
                levelNumber: 3,
                title: 'The Custom Build',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'oop-3',
                        title: 'The Custom Build',
                        description: 'Use __init__ to accept name and model when creating a Drone.',
                        starterCode: 'class Drone:\n    # Add __init__ method\n    \n\ndrone1 = Drone("Scout", "DX-7")\nprint(drone1.name, drone1.model)',
                        solution: 'class Drone:\n    def __init__(self, name, model):\n        self.name = name\n        self.model = model\n\ndrone1 = Drone("Scout", "DX-7")\nprint(drone1.name, drone1.model)',
                        hints: ['__init__(self, arg1, arg2)', 'self.name = name'],
                        expectedOutput: 'Scout DX-7',
                        concept: 'Init'
                    }
                ],
                project: {
                    id: 'project-4',
                    title: 'The Robot Army',
                    description: 'Create a Robot class and simulate a battle!',
                    requirements: [
                        'Robot class with name, hp=100, attack_power=20',
                        'attack(target) method that reduces target.hp by attack_power',
                        'is_alive() method returns True if hp > 0',
                        'Create Red, Blue, Green robots and battle'
                    ],
                    starterCode: '# Robot Army Battle Simulator\n\nclass Robot:\n    # Your code here\n    pass\n\n# Create robots\n\n# Battle!\n',
                    concepts: ['classes', 'methods', 'init', 'objects']
                }
            }
        ]
    },

    // =============================================
    // ACT 5: THE SAFETY NET (Exceptions)
    // =============================================
    {
        id: 5,
        title: 'The Safety Net',
        subtitle: 'Try/Except, Error Handling',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act5-level1',
                actId: 5,
                levelNumber: 1,
                title: 'The Crash',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'except-1',
                        title: 'The Crash',
                        description: 'The code divides by zero and crashes. Wrap it in try/except to print "Error Detected" instead.',
                        starterCode: '# This crashes! Fix it.\nresult = 100 / 0\nprint(result)',
                        solution: 'try:\n    result = 100 / 0\n    print(result)\nexcept ZeroDivisionError:\n    print("Error Detected")',
                        hints: ['Wrap risky code in try:', 'except catches the error'],
                        expectedOutput: 'Error Detected',
                        concept: 'Try/Except'
                    }
                ],
                project: {
                    id: 'project-5',
                    title: 'The Robust Input',
                    description: 'Create a function that safely converts input to a number, handling errors gracefully.',
                    requirements: [
                        'Create safe_int(value) function',
                        'Try to convert value to int',
                        'If ValueError, return 0 instead',
                        'Test with "42" and "hello"'
                    ],
                    starterCode: '# Robust Input Handler\n\ndef safe_int(value):\n    # Your code here\n    pass\n\n# Test\nprint(safe_int("42"))\nprint(safe_int("hello"))',
                    concepts: ['try_except', 'functions', 'type_casting']
                }
            }
        ]
    },

    // =============================================
    // ACT 6: THE TOOLBOX (Modules)
    // =============================================
    {
        id: 6,
        title: 'The Toolbox',
        subtitle: 'Math, Random, Imports',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act6-level1',
                actId: 6,
                levelNumber: 1,
                title: 'The Square Root',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'module-1',
                        title: 'The Square Root',
                        description: 'Import the math module. Calculate the square root of 144.',
                        starterCode: '# Import math module\n\n# Calculate sqrt of 144\nresult = \nprint(result)',
                        solution: 'import math\n\nresult = math.sqrt(144)\nprint(result)',
                        hints: ['import module_name', 'module.function()'],
                        expectedOutput: '12.0',
                        concept: 'Math'
                    }
                ],
                project: undefined
            },
            {
                id: 'act6-level2',
                actId: 6,
                levelNumber: 2,
                title: 'The Critical Hit',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'module-2',
                        title: 'The Critical Hit',
                        description: 'Import random. Generate a random number between 1 and 100 for critical hit chance.',
                        starterCode: '# Import random\n\n# Generate random 1-100\ncrit_chance = \nprint(crit_chance)',
                        solution: 'import random\n\ncrit_chance = random.randint(1, 100)\nprint(crit_chance)',
                        hints: ['random.randint(min, max)', 'Both min and max are inclusive'],
                        expectedOutput: '(random number)',
                        concept: 'Random'
                    }
                ],
                project: {
                    id: 'project-6',
                    title: 'The Dice Roller',
                    description: 'Create a dice rolling simulator for your tabletop game.',
                    requirements: [
                        'Import random module',
                        'Create roll_dice() function returning 1-6',
                        'Roll 2 dice and sum them',
                        'Print both dice values and the total'
                    ],
                    starterCode: '# Dice Rolling Simulator\nimport random\n\n# Define roll function\n\n# Roll 2 dice and sum\n',
                    concepts: ['random', 'functions', 'import']
                }
            },
            {
                id: 'act6-level3',
                actId: 6,
                levelNumber: 3,
                title: 'The Wrapper',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'module-3',
                        title: 'Decorators',
                        description: 'Create a decorator @timer that measures how long a function takes to run.',
                        starterCode: 'import time\n\n# Define the timer decorator\ndef timer(func):\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        end = time.time()\n        print(f"Execution time: {end - start:.4f}s")\n        return result\n    return wrapper\n\n# Apply decorator to this function\ndef slow_function():\n    time.sleep(0.1)\n    print("Function complete!")\n\n# Call the function\nslow_function()',
                        solution: 'import time\n\ndef timer(func):\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        end = time.time()\n        print(f"Execution time: {end - start:.4f}s")\n        return result\n    return wrapper\n\n@timer\ndef slow_function():\n    time.sleep(0.1)\n    print("Function complete!")\n\nslow_function()',
                        hints: ['Add @timer above def slow_function()', 'Decorator wraps the function', '@decorator is syntactic sugar'],
                        expectedOutput: 'Function complete!',
                        concept: 'Decorators'
                    }
                ],
                project: {
                    id: 'project-6b',
                    title: 'The Logger Decorator',
                    description: 'Create a @logger decorator that logs function calls.',
                    requirements: [
                        'Create @logger decorator',
                        'Log function name when called',
                        'Log arguments passed',
                        'Log return value',
                        'Apply to multiple functions'
                    ],
                    starterCode: '# Logger Decorator\n\ndef logger(func):\n    # Your code here\n    pass\n\n# Apply to functions\n@logger\ndef add(a, b):\n    return a + b\n\nadd(5, 3)',
                    concepts: ['decorators', 'functions', 'logging']
                }
            }
        ]
    },

    // =============================================
    // ACT 7: THE CLEANER (String Manipulation)
    // =============================================
    {
        id: 7,
        title: 'The Cleaner',
        subtitle: 'Slicing, F-Strings, Methods',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act7-level1',
                actId: 7,
                levelNumber: 1,
                title: 'The Log Parser',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'string-1',
                        title: 'The Log Parser',
                        description: 'Extract "Error" from the log string "[2025] Error: System Fail".',
                        starterCode: 'log = "[2025] Error: System Fail"\n\n# Extract "Error" using slicing\ncode = \nprint(code)',
                        solution: 'log = "[2025] Error: System Fail"\n\ncode = log[7:12]\nprint(code)',
                        hints: ['string[start:end]', 'Count character positions starting at 0'],
                        expectedOutput: 'Error',
                        concept: 'Slicing'
                    }
                ],
                project: undefined
            },
            {
                id: 'act7-level2',
                actId: 7,
                levelNumber: 2,
                title: 'The Report',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'string-2',
                        title: 'The Report',
                        description: 'Format a sensor report: "Sensor 5: 42.5 degrees" using f-string.',
                        starterCode: 'sensor_id = 5\ntemp = 42.5\n\n# Create formatted report\nreport = \nprint(report)',
                        solution: 'sensor_id = 5\ntemp = 42.5\n\nreport = f"Sensor {sensor_id}: {temp} degrees"\nprint(report)',
                        hints: ['f"text {variable} more text"', 'Variables go inside {}'],
                        expectedOutput: 'Sensor 5: 42.5 degrees',
                        concept: 'F-Strings'
                    }
                ],
                project: undefined
            }
        ]
    },

    // =============================================
    // ACT 8: THE FILES (File I/O - Simulated)
    // =============================================
    {
        id: 8,
        title: 'The Files',
        subtitle: 'Read, Write, Parse',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act8-level1',
                actId: 8,
                levelNumber: 1,
                title: 'The Virtual Log',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'file-1',
                        title: 'The Virtual Log',
                        description: 'Simulate writing to a log. Append "System Online" to the log_data list and print all entries.',
                        starterCode: '# Simulated file system\nlog_data = ["Boot sequence started", "Loading modules"]\n\n# Add new entry\n\n# Print all logs\nfor entry in log_data:\n    print(entry)',
                        solution: 'log_data = ["Boot sequence started", "Loading modules"]\n\nlog_data.append("System Online")\n\nfor entry in log_data:\n    print(entry)',
                        hints: ['.append() adds to list', 'Use for loop to print each'],
                        expectedOutput: 'Boot sequence started\nLoading modules\nSystem Online',
                        concept: 'Write'
                    }
                ],
                project: {
                    id: 'project-8',
                    title: 'The Log Parser',
                    description: 'Parse a multi-line log and count warnings.',
                    requirements: [
                        'Given a multi-line log string',
                        'Split into individual lines',
                        'Count how many lines contain "WARNING"',
                        'Print the count'
                    ],
                    starterCode: '# Log Parser\nlog_file = """INFO: System started\nWARNING: Low memory\nINFO: User logged in\nWARNING: High CPU\nERROR: Connection lost\nWARNING: Disk space low"""\n\n# Count warnings\n',
                    concepts: ['strings', 'loops', 'conditionals']
                }
            },
            {
                id: 'act8-level2',
                actId: 8,
                levelNumber: 2,
                title: 'The Stream',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'file-2',
                        title: 'Generators (Yield)',
                        description: 'Use yield instead of return to handle a massive dataset without crashing memory. Create a generator that yields numbers 1 to 5.',
                        starterCode: '# Generator function uses yield\n# Unlike return, yield pauses and resumes\n\ndef count_up(n):\n    # Use yield in a loop to generate 1 to n\n    i = 1\n    while i <= n:\n        # yield here\n        i += 1\n\n# Use the generator\nfor num in count_up(5):\n    print(num)',
                        solution: 'def count_up(n):\n    i = 1\n    while i <= n:\n        yield i\n        i += 1\n\nfor num in count_up(5):\n    print(num)',
                        hints: ['yield i instead of return i', 'Generator pauses at yield', 'for loop consumes the generator'],
                        expectedOutput: '1\n2\n3\n4\n5',
                        concept: 'Generators'
                    },
                    {
                        id: 'file-3',
                        title: 'Memory Efficient Processing',
                        description: 'Process a "large dataset" using a generator. Sum the squares of numbers 1-1000 without storing them all in memory.',
                        starterCode: '# Bad way: creates a huge list in memory\n# big_list = [x**2 for x in range(1, 1001)]\n\n# Good way: generator expression uses ()\ndef square_generator(limit):\n    for i in range(1, limit + 1):\n        yield i ** 2\n\n# Sum without storing all values\ntotal = sum(square_generator(1000))\nprint(total)',
                        solution: 'def square_generator(limit):\n    for i in range(1, limit + 1):\n        yield i ** 2\n\ntotal = sum(square_generator(1000))\nprint(total)',
                        hints: ['Generator yields one value at a time', 'sum() works with generators', 'Memory stays constant'],
                        expectedOutput: '333833500',
                        concept: 'Memory Efficiency'
                    }
                ],
                project: {
                    id: 'project-8b',
                    title: 'The Infinite Stream',
                    description: 'Create a generator that produces an infinite sequence of Fibonacci numbers.',
                    requirements: [
                        'Create fib_generator() using yield',
                        'Each yield is the next Fibonacci number',
                        'Take first 10 Fibonacci numbers',
                        'Print them'
                    ],
                    starterCode: '# Infinite Fibonacci Generator\n\ndef fib_generator():\n    # Your code here\n    pass\n\n# Get first 10 Fibonacci numbers\ncount = 0\nfor fib in fib_generator():\n    print(fib)\n    count += 1\n    if count >= 10:\n        break',
                    concepts: ['generators', 'yield', 'infinite_sequences']
                }
            }
        ]
    },

    // =============================================
    // ACT 9: THE QUALITY CONTROL (Testing)
    // =============================================
    {
        id: 9,
        title: 'Quality Control',
        subtitle: 'Assert, Testing',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act9-level1',
                actId: 9,
                levelNumber: 1,
                title: 'The Assertion',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'test-1',
                        title: 'The Assertion',
                        description: 'Use assert to verify that calc_force(10, 10) equals 100.',
                        starterCode: 'def calc_force(mass, accel):\n    return mass * accel\n\n# Test with assert\n\nprint("All tests passed!")',
                        solution: 'def calc_force(mass, accel):\n    return mass * accel\n\nassert calc_force(10, 10) == 100\nprint("All tests passed!")',
                        hints: ['assert condition', 'If false, raises AssertionError'],
                        expectedOutput: 'All tests passed!',
                        concept: 'Assert'
                    }
                ],
                project: undefined
            }
        ]
    },

    // =============================================
    // ACT 10: THE ARCHITECT (Final Synthesis)
    // =============================================
    {
        id: 10,
        title: 'The Architect',
        subtitle: 'Final Challenge',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act10-level1',
                actId: 10,
                levelNumber: 1,
                title: 'The Mars Rover',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'final-1',
                        title: 'The Mars Rover',
                        description: 'Create a Rover class with x, y coordinates. Accept commands "M" (move forward), "L" (turn left), "R" (turn right). Process "MMR" and report position.',
                        starterCode: '# Mars Rover Challenge\n# Commands: M=move, L=left, R=right\n# Starting direction: North (up)\n\nclass Rover:\n    # Your code here\n    pass\n\n# Create rover at (0, 0)\n\n# Process commands "MMR"\n\n# Print final position\n',
                        solution: 'class Rover:\n    def __init__(self):\n        self.x = 0\n        self.y = 0\n        self.direction = 0  # 0=N, 1=E, 2=S, 3=W\n        self.moves = [(0,1), (1,0), (0,-1), (-1,0)]\n    \n    def move(self):\n        dx, dy = self.moves[self.direction]\n        self.x += dx\n        self.y += dy\n    \n    def left(self):\n        self.direction = (self.direction - 1) % 4\n    \n    def right(self):\n        self.direction = (self.direction + 1) % 4\n    \n    def execute(self, commands):\n        for cmd in commands:\n            if cmd == "M": self.move()\n            elif cmd == "L": self.left()\n            elif cmd == "R": self.right()\n\nrover = Rover()\nrover.execute("MMR")\nprint(f"Position: ({rover.x}, {rover.y})")',
                        hints: ['Track direction as 0-3', 'Use modulo % 4 for turning', 'Store move deltas in a list'],
                        expectedOutput: 'Position: (0, 2)',
                        concept: 'Final Synthesis'
                    }
                ],
                project: {
                    id: 'project-10',
                    title: 'The Complete Mars Mission',
                    description: 'Build a fully functional Mars Rover simulator that can handle complex command sequences.',
                    requirements: [
                        'Rover class with position and direction',
                        'Process command string like "LMLMRM"',
                        'Report final (x, y) coordinates',
                        'Add is_at_origin() method',
                        'Test with multiple command sequences'
                    ],
                    starterCode: '# Complete Mars Rover Mission\n# Build the ultimate rover!\n\n',
                    concepts: ['classes', 'methods', 'loops', 'strings', 'conditionals']
                }
            }
        ]
    },

    // =============================================
    // ACT 11: THE BUG BOUNTY (Debug Mode) 🔴
    // =============================================
    {
        id: 11,
        title: 'The Bug Bounty',
        subtitle: 'Debug Mode - Find & Fix',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act11-level1',
                actId: 11,
                levelNumber: 1,
                title: 'Off-By-One Error',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'debug-1',
                        title: 'Off-By-One Error',
                        description: '🔴 BUG BOUNTY: This code crashes with IndexError. Find the bug and fix it.\n\nThe code is trying to print all items in a list, but crashes.',
                        starterCode: `# BUG: IndexError - list index out of range
items = ['apple', 'banana', 'cherry']

for i in range(len(items)):
    print(items[i + 1])  # 🔴 Bug is here!`,
                        solution: `items = ['apple', 'banana', 'cherry']

for i in range(len(items)):
    print(items[i])`,
                        hints: ['When i=2, items[i+1] is items[3]', 'But the list only has indices 0, 1, 2', 'Remove the +1'],
                        expectedOutput: 'apple\nbanana\ncherry',
                        concept: 'Index Errors'
                    }
                ],
                project: undefined
            },
            {
                id: 'act11-level2',
                actId: 11,
                levelNumber: 2,
                title: 'The Infinite Loop',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'debug-2',
                        title: 'The Infinite Loop',
                        description: '🔴 BUG BOUNTY: This countdown never ends. Fix it so it prints 3, 2, 1, Done!',
                        starterCode: `# BUG: Infinite loop!
count = 3

while count > 0:
    print(count)
    # 🔴 We never decrease count!

print("Done!")`,
                        solution: `count = 3

while count > 0:
    print(count)
    count -= 1

print("Done!")`,
                        hints: ['count stays at 3 forever', 'We need to decrease it each loop', 'Add count -= 1 inside the loop'],
                        expectedOutput: '3\n2\n1\nDone!',
                        concept: 'Loop Control'
                    }
                ],
                project: undefined
            },
            {
                id: 'act11-level3',
                actId: 11,
                levelNumber: 3,
                title: 'The Wrong Return',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'debug-3',
                        title: 'The Wrong Return',
                        description: '🔴 BUG BOUNTY: This function always returns True even for empty lists. Fix the logic error.',
                        starterCode: `# BUG: Logic error - should return False for empty list
def has_items(my_list):
    if len(my_list) > 0:
        return True
    return True  # 🔴 Bug here!

print(has_items([1, 2, 3]))  # Should be True
print(has_items([]))         # Should be False`,
                        solution: `def has_items(my_list):
    if len(my_list) > 0:
        return True
    return False

print(has_items([1, 2, 3]))
print(has_items([]))`,
                        hints: ['The second return is wrong', 'Empty list should return False', 'Change the second return True to False'],
                        expectedOutput: 'True\nFalse',
                        concept: 'Logic Errors'
                    }
                ],
                project: undefined
            },
            {
                id: 'act11-level4',
                actId: 11,
                levelNumber: 4,
                title: 'The Type Mismatch',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'debug-4',
                        title: 'The Type Mismatch',
                        description: '🔴 BUG BOUNTY: This code should add user input to existing total, but crashes with TypeError.',
                        starterCode: `# BUG: TypeError - can't concatenate str and int
user_input = "50"
existing_total = 100

# 🔴 Bug: input is a string!
new_total = existing_total + user_input
print(f"Total: {new_total}")`,
                        solution: `user_input = "50"
existing_total = 100

new_total = existing_total + int(user_input)
print(f"Total: {new_total}")`,
                        hints: ['user_input is a string "50", not number 50', 'You need to convert it', 'Use int() to convert string to integer'],
                        expectedOutput: 'Total: 150',
                        concept: 'Type Conversion'
                    }
                ],
                project: undefined
            },
            {
                id: 'act11-level5',
                actId: 11,
                levelNumber: 5,
                title: 'The Scope Trap',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'debug-5',
                        title: 'The Scope Trap',
                        description: '🔴 BUG BOUNTY: The counter never updates outside the function. Fix the scope issue.',
                        starterCode: `# BUG: Variable scope issue
counter = 0

def increment():
    counter = counter + 1  # 🔴 Bug here!
    
increment()
increment()
print(f"Counter: {counter}")  # Should be 2`,
                        solution: `counter = 0

def increment():
    global counter
    counter = counter + 1
    
increment()
increment()
print(f"Counter: {counter}")`,
                        hints: ['The function creates a local variable', 'We need to modify the global one', 'Add "global counter" inside the function'],
                        expectedOutput: 'Counter: 2',
                        concept: 'Variable Scope'
                    }
                ],
                project: {
                    id: 'project-11',
                    title: 'The Debug Master',
                    description: 'Fix this broken calculator class that has 3 different bugs.',
                    requirements: [
                        'Fix the divide-by-zero crash',
                        'Fix the history not updating',
                        'Fix the clear() not resetting result',
                        'All tests should pass'
                    ],
                    starterCode: `# Broken Calculator - Find and fix 3 bugs!
class Calculator:
    def __init__(self):
        self.result = 0
        self.history = []
    
    def add(self, x):
        self.result += x
        # Bug 1: history.append missing
        return self.result
    
    def divide(self, x):
        # Bug 2: No division by zero check
        self.result /= x
        return self.result
    
    def clear(self):
        # Bug 3: result not reset
        self.history = []

calc = Calculator()
print(calc.add(10))
print(calc.divide(2))
calc.clear()
print(calc.result)  # Should be 0`,
                    concepts: ['Debugging', 'Error Handling', 'Classes']
                }
            }
        ]
    },

    // =============================================
    // ACT 12: THE API BUILDER (System Design) 🏗️
    // =============================================
    {
        id: 12,
        title: 'The API Builder',
        subtitle: 'System Design',
        unlocked: false,
        completed: false,
        levels: [
            {
                id: 'act12-level1',
                actId: 12,
                levelNumber: 1,
                title: 'The User Database',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'api-1',
                        title: 'The User Database',
                        description: '🏗️ SYSTEM DESIGN: Build a mini database system.\n\nCreate a dictionary `db`. Write `add_user(id, name)` and `get_user(id)` functions.\n\nget_user must return "404 Not Found" if ID doesn\'t exist.',
                        starterCode: `# Build a User Database System
db = {}

def add_user(user_id, name):
    # Add user to db
    pass

def get_user(user_id):
    # Return name or "404 Not Found"
    pass

# Test
add_user(1, "Alice")
add_user(2, "Bob")
print(get_user(1))   # Alice
print(get_user(99))  # 404 Not Found`,
                        solution: `db = {}

def add_user(user_id, name):
    db[user_id] = name

def get_user(user_id):
    if user_id in db:
        return db[user_id]
    return "404 Not Found"

add_user(1, "Alice")
add_user(2, "Bob")
print(get_user(1))
print(get_user(99))`,
                        hints: ['db[user_id] = name to add', 'Check if user_id in db', 'Return "404 Not Found" if not found'],
                        expectedOutput: 'Alice\n404 Not Found',
                        concept: 'CRUD Operations'
                    }
                ],
                project: undefined
            },
            {
                id: 'act12-level2',
                actId: 12,
                levelNumber: 2,
                title: 'The Cache Layer',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'api-2',
                        title: 'The Cache Layer',
                        description: '🏗️ SYSTEM DESIGN: Build a caching system.\n\nCreate a function that caches expensive calculations. If the same input is requested twice, return from cache.',
                        starterCode: `# Build a Cache System
cache = {}

def expensive_calc(n):
    # Check cache first
    # If not cached, calculate n * n * n
    # Store in cache before returning
    pass

print(expensive_calc(5))   # Calculates: 125
print(expensive_calc(5))   # From cache: 125
print(expensive_calc(10))  # Calculates: 1000`,
                        solution: `cache = {}

def expensive_calc(n):
    if n in cache:
        return cache[n]
    result = n * n * n
    cache[n] = result
    return result

print(expensive_calc(5))
print(expensive_calc(5))
print(expensive_calc(10))`,
                        hints: ['Check if n in cache first', 'If cached, return cache[n]', 'Otherwise calculate, store, and return'],
                        expectedOutput: '125\n125\n1000',
                        concept: 'Caching'
                    }
                ],
                project: undefined
            },
            {
                id: 'act12-level3',
                actId: 12,
                levelNumber: 3,
                title: 'The Rate Limiter',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'api-3',
                        title: 'The Rate Limiter',
                        description: '🏗️ SYSTEM DESIGN: Build a rate limiter.\n\nAllow only 3 requests per user. After 3, return "429 Too Many Requests".',
                        starterCode: `# Build a Rate Limiter
request_count = {}

def make_request(user_id):
    # Track requests per user
    # Return "OK" if under limit (3)
    # Return "429 Too Many Requests" if over
    pass

print(make_request("user1"))  # OK
print(make_request("user1"))  # OK
print(make_request("user1"))  # OK
print(make_request("user1"))  # 429 Too Many Requests`,
                        solution: `request_count = {}

def make_request(user_id):
    if user_id not in request_count:
        request_count[user_id] = 0
    
    if request_count[user_id] >= 3:
        return "429 Too Many Requests"
    
    request_count[user_id] += 1
    return "OK"

print(make_request("user1"))
print(make_request("user1"))
print(make_request("user1"))
print(make_request("user1"))`,
                        hints: ['Initialize count to 0 if new user', 'Check if count >= 3', 'Increment count for each request'],
                        expectedOutput: 'OK\nOK\nOK\n429 Too Many Requests',
                        concept: 'Rate Limiting'
                    }
                ],
                project: undefined
            },
            {
                id: 'act12-level4',
                actId: 12,
                levelNumber: 4,
                title: 'The Event Queue',
                unlocked: false,
                completed: false,
                mastery: 0,
                challenges: [
                    {
                        id: 'api-4',
                        title: 'The Event Queue',
                        description: '🏗️ SYSTEM DESIGN: Build an event queue.\n\nImplement `enqueue(event)`, `dequeue()`, and `peek()`.\n\nFIFO order (First In, First Out).',
                        starterCode: `# Build an Event Queue
queue = []

def enqueue(event):
    # Add to end of queue
    pass

def dequeue():
    # Remove and return from front
    # Return None if empty
    pass

def peek():
    # Return front without removing
    # Return None if empty
    pass

enqueue("login")
enqueue("purchase")
print(peek())      # login
print(dequeue())   # login
print(dequeue())   # purchase`,
                        solution: `queue = []

def enqueue(event):
    queue.append(event)

def dequeue():
    if len(queue) == 0:
        return None
    return queue.pop(0)

def peek():
    if len(queue) == 0:
        return None
    return queue[0]

enqueue("login")
enqueue("purchase")
print(peek())
print(dequeue())
print(dequeue())`,
                        hints: ['append() adds to end', 'pop(0) removes from front', 'queue[0] peeks at front'],
                        expectedOutput: 'login\nlogin\npurchase',
                        concept: 'Queue Data Structure'
                    }
                ],
                project: {
                    id: 'project-12',
                    title: 'The Microservice',
                    description: 'Build a complete mini-backend with User Auth, Rate Limiting, and Caching.',
                    requirements: [
                        'User registration with password',
                        'Login returns token (simple string)',
                        'Rate limit: 5 requests per token',
                        'Cache user data after first lookup',
                        'Handle all error cases'
                    ],
                    starterCode: `# The Microservice - Mini Backend
users = {}
tokens = {}
cache = {}
rate_limits = {}

def register(username, password):
    # Add user, return success/fail
    pass

def login(username, password):
    # Return token if valid, else "401 Unauthorized"
    pass

def get_profile(token):
    # Return user profile (with caching + rate limiting)
    pass

# Test your system!`,
                    concepts: ['Auth', 'Rate Limiting', 'Caching', 'Error Handling']
                }
            }
        ]
    }
];
