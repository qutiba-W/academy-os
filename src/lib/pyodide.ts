// Pyodide type declarations
declare global {
    interface Window {
        loadPyodide: (config?: {
            indexURL?: string;
            stdout?: (msg: string) => void;
            stderr?: (msg: string) => void;
        }) => Promise<PyodideInterface>;
    }
}

export interface PyodideInterface {
    runPython: (code: string) => unknown;
    runPythonAsync: (code: string) => Promise<unknown>;
    loadPackage: (packages: string | string[]) => Promise<void>;
    globals: Map<string, unknown>;
    setStdout: (options: { batched: (msg: string) => void }) => void;
    setStderr: (options: { batched: (msg: string) => void }) => void;
}

let pyodideInstance: PyodideInterface | null = null;
let pyodideLoading: Promise<PyodideInterface> | null = null;

export async function initPyodide(): Promise<PyodideInterface> {
    if (pyodideInstance) {
        return pyodideInstance;
    }

    if (pyodideLoading) {
        return pyodideLoading;
    }

    pyodideLoading = (async () => {
        console.log('Loading Pyodide...');
        const pyodide = await window.loadPyodide({
            indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/'
        });
        console.log('Pyodide loaded successfully!');
        pyodideInstance = pyodide;
        return pyodide;
    })();

    return pyodideLoading;
}

export interface ExecutionOutput {
    success: boolean;
    stdout: string;
    stderr: string;
    result: unknown;
    executionTimeMs: number;
}

export async function runPythonCode(code: string): Promise<ExecutionOutput> {
    const startTime = performance.now();
    let stdout = '';
    let stderr = '';

    try {
        const pyodide = await initPyodide();

        // Capture stdout
        pyodide.setStdout({
            batched: (msg: string) => {
                stdout += msg + '\n';
            }
        });

        // Capture stderr
        pyodide.setStderr({
            batched: (msg: string) => {
                stderr += msg + '\n';
            }
        });

        // Run the code
        const result = await pyodide.runPythonAsync(code);

        return {
            success: true,
            stdout: stdout.trim(),
            stderr: stderr.trim(),
            result,
            executionTimeMs: performance.now() - startTime
        };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);

        // Parse Python error type
        let errorType = 'Error';
        const match = errorMessage.match(/^(\w+Error):/m);
        if (match) {
            errorType = match[1];
        }

        return {
            success: false,
            stdout: stdout.trim(),
            stderr: errorMessage,
            result: null,
            executionTimeMs: performance.now() - startTime
        };
    }
}
