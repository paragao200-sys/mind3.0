import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../store';
import { Play, RotateCcw, Save, Lightbulb, CheckCircle, ChevronDown, ChevronUp, Terminal, HelpCircle, Copy, Check, ChevronRight } from 'lucide-react';

declare global {
  interface Window {
    CodeMirror: any;
    loadPyodide: any;
    pyodide: any;
    Babel: any;
  }
}

interface CodeEditorProps {
  exerciseId: string;
  initialCode: string;
  solution: string;
  language: 'html' | 'javascript' | 'python';
  hint?: { pt: string; en: string };
  onComplete: () => void;
  isCompleted: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ 
  exerciseId, 
  initialCode: exerciseInitialCode, 
  solution, 
  language, 
  hint, 
  onComplete,
  isCompleted
}) => {
  const { language: appLang, addXP } = useStore();
  const editorRef = useRef<HTMLDivElement>(null);
  const cmRef = useRef<any>(null);
  const [output, setOutput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [startTime] = useState(Date.now());
  const [isReady, setIsReady] = useState(false);
  const [pyodide, setPyodide] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const [debugLine, setDebugLine] = useState<number | null>(null);
  const [variables, setVariables] = useState<Record<string, any>>({});
  const [isDebugMode, setIsDebugMode] = useState(false);

  const t = {
    pt: {
      run: 'Executar',
      reset: 'Resetar',
      save: 'Salvar',
      hint: 'Ver Dica',
      solution: 'Ver Solução',
      output: 'Resultado / Console',
      complete: 'Exercício Concluído ✓',
      timeWarn: 'Solução disponível em breve...',
      running: 'Executando...',
      debug: 'Debugger JS',
      step: 'Próximo Passo',
      stop: 'Parar Debug'
    },
    en: {
      run: 'Run',
      reset: 'Reset',
      save: 'Save',
      hint: 'Show Hint',
      solution: 'Show Solution',
      output: 'Output / Console',
      complete: 'Exercise Completed ✓',
      timeWarn: 'Solution available soon...',
      running: 'Running...',
      debug: 'JS Debugger',
      step: 'Next Step',
      stop: 'Stop Debug'
    }
  }[appLang];

  const handleDebug = async () => {
    if (language !== 'javascript') {
      setOutput('O Debugger está disponível apenas para JavaScript neste momento.');
      return;
    }

    setIsDebugMode(true);
    const code = cmRef.current.getValue();
    const lines = code.split('\n');
    let currentStep = 0;
    setOutput('Debugger iniciado. Clique em "Próximo Passo" para avançar.');

    // Simulated "Variable Tracker" logic
    // In a real scenario, we'd use a parser, here we search for basic assignments
    const varMap: Record<string, any> = {};
    
    const runNextStep = () => {
      if (currentStep >= lines.length) {
        setIsDebugMode(false);
        setDebugLine(null);
        setOutput(prev => prev + '\n\nExecução concluída.');
        return;
      }

      setDebugLine(currentStep);
      const line = lines[currentStep].trim();
      
      // Simple assignment detection
      if (line.includes('=') && !line.includes('==') && !line.includes('===')) {
        const parts = line.split('=');
        const varName = parts[0].replace(/(let|var|const)\s+/, '').trim();
        const value = parts[1].replace(';', '').trim();
        varMap[varName] = value;
        setVariables({ ...varMap });
      }

      if (line.includes('console.log')) {
        const msg = line.match(/\((.*)\)/)?.[1] || '';
        setOutput(prev => prev + `\n[DEBUG] ${msg}`);
      }

      currentStep++;
    };

    // We attach runNextStep to a window object temporarily or use a state
    (window as any)._runDebugStep = runNextStep;
  };

  useEffect(() => {
    if (cmRef.current && debugLine !== null) {
      cmRef.current.setCursor({ line: debugLine, ch: 0 });
      // Remove old markers
      cmRef.current.getAllMarks().forEach((m: any) => m.clear());
      // Add new mark
      cmRef.current.markText(
        { line: debugLine, ch: 0 },
        { line: debugLine, ch: 100 },
        { className: 'bg-yellow-500/30 font-bold' }
      );
    }
  }, [debugLine]);

  useEffect(() => {
    // Load CDNs
    const loadDependencies = async () => {
      // CSS
      if (!document.getElementById('cm-css')) {
        const link = document.createElement('link');
        link.id = 'cm-css';
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/codemirror.min.css';
        document.head.appendChild(link);
      }
      if (!document.getElementById('cm-dracula')) {
        const link = document.createElement('link');
        link.id = 'cm-dracula';
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/theme/dracula.min.css';
        document.head.appendChild(link);
      }

      // JS
      const loadScript = (src: string, id: string) => {
        return new Promise((resolve) => {
          if (document.getElementById(id)) {
            resolve(true);
            return;
          }
          const script = document.createElement('script');
          script.id = id;
          script.src = src;
          script.onload = () => resolve(true);
          document.body.appendChild(script);
        });
      };

      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/codemirror.min.js', 'cm-js');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/xml/xml.min.js', 'cm-xml');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/javascript/javascript.min.js', 'cm-js-mode');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/css/css.min.js', 'cm-css-mode');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/htmlmixed/htmlmixed.min.js', 'cm-htmlmixed');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/python/python.min.js', 'cm-python');
      
      if (language === 'python') {
        await loadScript('https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js', 'pyodide-js');
        if (!window.pyodide) {
           const p = await window.loadPyodide();
           window.pyodide = p;
           setPyodide(p);
        } else {
           setPyodide(window.pyodide);
        }
      }

      setIsReady(true);
    };

    loadDependencies();
  }, [language]);

  useEffect(() => {
    if (!isReady || !editorRef.current || cmRef.current) return;

    const savedCode = localStorage.getItem(`code_${exerciseId}`);
    const initialValue = savedCode || exerciseInitialCode;

    cmRef.current = window.CodeMirror(editorRef.current, {
      value: initialValue,
      mode: language === 'html' ? 'htmlmixed' : language === 'javascript' ? 'javascript' : 'python',
      theme: 'dracula',
      lineNumbers: true,
      autoCloseTags: true,
      autoCloseBrackets: true,
      indentUnit: 2,
      tabSize: 2,
      lineWrapping: true,
    });

    cmRef.current.on('change', () => {
      // Optional: auto-save on change or just wait for Save button
    });

    return () => {
      if (cmRef.current) {
        // CodeMirror doesn't have a formal destroy but clearing innerHTML usually works for cleanup
        editorRef.current!.innerHTML = '';
        cmRef.current = null;
      }
    };
  }, [isReady, exerciseId]);

  const handleRun = async () => {
    setAttempts(prev => prev + 1);
    const code = cmRef.current.getValue();
    setOutput(t.running);

    if (language === 'html') {
      setOutput('Rendered to iframe.');
      // The iframe will update via srcDoc in the render
    } else if (language === 'javascript') {
      // Check if it's a React exercise (contains JSX or React-like patterns)
      const isReact = code.includes('React.') || code.includes('<') || code.includes('function App');
      
      if (isReact) {
        setOutput('React App Rendered.');
        // We'll use the iframe for React apps too
      } else {
        try {
          const logs: string[] = [];
          const originalLog = console.log;
          console.log = (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' '));
          
          // Eval the code
          // Note: using Function constructor is slightly safer than eval
          new Function(code)();
          
          console.log = originalLog;
          setOutput(logs.join('\n') || 'Executed successfully (no console output).');
        } catch (err: any) {
          setOutput(`Error: ${err.message}`);
        }
      }
    } else if (language === 'python' && pyodide) {
      try {
        // Redirect stdout for Python
        pyodide.runPython(`
          import sys
          import io
          sys.stdout = io.String()
        `);
        await pyodide.loadPackagesFromImports(code);
        await pyodide.runPythonAsync(code);
        const stdout = pyodide.runPython("sys.stdout.getvalue()");
        setOutput(stdout || 'Executed successfully.');
      } catch (err: any) {
        setOutput(`Python Error: ${err.message}`);
      }
    }
  };

  const getIframeSrcDoc = () => {
    try {
      const code = cmRef.current?.getValue() || '';
      if (language === 'html') return code;
      
      if (language === 'javascript') {
        const isReact = code.includes('React.') || code.includes('<') || code.includes('function App');
        if (!isReact) return '';

        return `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="UTF-8" />
            <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
            <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
            <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
            <style>
              body { font-family: sans-serif; padding: 20px; color: white; background: #18181B; }
            </style>
          </head>
          <body>
            <div id="root"></div>
            <script type="text/babel">
              try {
                ${code}
                
                // Auto-render App if defined
                if (typeof App !== 'undefined') {
                  const root = ReactDOM.createRoot(document.getElementById('root'));
                  root.render(<App />);
                } else if (typeof Contador !== 'undefined') {
                   const root = ReactDOM.createRoot(document.getElementById('root'));
                   root.render(<Contador />);
                } else if (typeof Perfil !== 'undefined') {
                   const root = ReactDOM.createRoot(document.getElementById('root'));
                   root.render(<Perfil nome="Dev" cargo="Engineer" avatar="https://i.pravatar.cc/100" />);
                }
              } catch (e) {
                document.getElementById('root').innerHTML = '<pre style="color: #ef4444; background: #450a0a; padding: 20px; border-radius: 12px; border: 1px solid #7f1d1d;">' + e.message + '</pre>';
              }
            </script>
          </body>
          </html>
        `;
      }
    } catch (err) {
      return 'Critical Error rendering iframe';
    }
    return '';
  };

  const handleSave = () => {
    const code = cmRef.current.getValue();
    localStorage.setItem(`code_${exerciseId}`, code);
  };

  const handleCopySolution = () => {
    navigator.clipboard.writeText(solution);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    if (confirm('Reset code to initial template?')) {
      cmRef.current.setValue(exerciseInitialCode);
      localStorage.removeItem(`code_${exerciseId}`);
    }
  };

  const canShowSolution = attempts >= 3 || (Date.now() - startTime >= 600000); // 10 min = 600000ms

  return (
    <div className="bg-[#0D0D0F] border border-[#27272A] rounded-2xl overflow-hidden flex flex-col h-[600px]">
      {/* Toolbar */}
      <div className="bg-[#18181B] px-4 py-3 border-b border-[#27272A] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <button 
              onClick={handleRun}
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold uppercase rounded-lg flex items-center gap-2 transition-all"
            >
              <Play className="w-3 h-3 fill-current" /> {t.run}
            </button>
            {language === 'javascript' && (
              <button 
                onClick={handleDebug}
                className={`px-4 py-1.5 text-[10px] font-bold uppercase rounded-lg flex items-center gap-2 transition-all ${
                  isDebugMode ? 'bg-yellow-500 text-black' : 'bg-[#27272A] text-yellow-500 hover:bg-yellow-500/20'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${isDebugMode ? 'bg-black animate-pulse' : 'bg-yellow-500'}`} />
                {t.debug}
              </button>
            )}
            {isDebugMode && (
              <button 
                onClick={() => (window as any)._runDebugStep?.()}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold uppercase rounded-lg flex items-center gap-2 transition-all shadow-lg"
              >
                <ChevronRight className="w-3 h-3" /> {t.step}
              </button>
            )}
            <button 
              onClick={handleSave}
              className="px-4 py-1.5 bg-[#27272A] hover:bg-[#3F3F46] text-[#A1A1AA] hover:text-white text-[10px] font-bold uppercase rounded-lg flex items-center gap-2 transition-all"
            >
              <Save className="w-3 h-3" /> {t.save}
            </button>
          </div>
          <div className="w-px h-4 bg-[#27272A]" />
          <button 
            onClick={handleReset}
            className="text-[10px] font-bold uppercase text-[#71717A] hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3 h-3" /> {t.reset}
          </button>
        </div>

        <div className="flex items-center gap-3">
          {hint && (
            <button 
              onClick={() => setShowHint(!showHint)}
              className={`p-2 rounded-lg transition-all ${showHint ? 'bg-yellow-500/20 text-yellow-500' : 'text-[#71717A] hover:text-white hover:bg-[#27272A]'}`}
              title={t.hint}
            >
              <Lightbulb className="w-4 h-4" />
            </button>
          )}
          <button 
            disabled={!canShowSolution}
            onClick={() => setShowSolution(!showSolution)}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
              !canShowSolution 
                ? 'opacity-30 cursor-not-allowed text-[#71717A]' 
                : showSolution ? 'bg-purple-600 text-white' : 'bg-[#27272A] text-purple-400 hover:bg-white hover:text-black'
            }`}
          >
            {t.solution}
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Editor Area */}
        <div className="flex-1 relative overflow-hidden flex flex-col">
          <div ref={editorRef} className="flex-1 custom-scrollbar text-sm" />
          
          {/* Hint Overlay */}
          {showHint && (
            <div className="absolute top-4 right-4 z-20 max-w-xs bg-yellow-500 text-black p-4 rounded-xl shadow-xl animate-in slide-in-from-top-2">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 shrink-0" />
                <p className="text-xs font-bold leading-relaxed">{hint[appLang]}</p>
              </div>
            </div>
          )}

          {/* Solution Overlay */}
          {showSolution && (
            <div className="absolute inset-0 z-30 bg-[#09090B]/95 p-8 flex flex-col gap-4 overflow-y-auto">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <h4 className="text-purple-400 font-bold uppercase tracking-widest text-[10px]">Reference Solution</h4>
                  <button 
                    onClick={handleCopySolution}
                    className="flex items-center gap-2 px-2 py-1 rounded bg-purple-500/20 text-purple-400 hover:bg-purple-500/40 transition-all text-[9px] font-bold uppercase"
                  >
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copied ? 'Copiado!' : 'Copy Snippet'}
                  </button>
                </div>
                <button onClick={() => setShowSolution(false)} className="text-[#71717A] hover:text-white uppercase text-[10px] font-bold">Close ×</button>
              </div>
              <pre className="p-4 bg-[#18181B] border border-purple-500/30 rounded-xl text-xs font-mono text-purple-100 whitespace-pre-wrap leading-relaxed">
                {solution}
              </pre>
            </div>
          )}
        </div>

        {/* Output Area */}
        <div className="w-[350px] border-l border-[#27272A] bg-[#09090B] flex flex-col overflow-hidden shrink-0">
          <div className="px-4 py-2 border-b border-[#27272A] flex items-center gap-2">
            <Terminal className="w-3 h-3 text-blue-500" />
            <span className="text-[9px] font-black uppercase text-[#71717A] tracking-widest">{t.output}</span>
          </div>
          <div className="flex-1 flex flex-col">
            {isDebugMode && Object.keys(variables).length > 0 && (
              <div className="p-4 bg-yellow-500/5 border-b border-yellow-500/20">
                <span className="text-[9px] font-black uppercase text-yellow-500 tracking-widest block mb-2">Scope / Variables</span>
                <div className="space-y-1">
                  {Object.entries(variables).map(([name, val]) => (
                    <div key={name} className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-yellow-200/70">{name}:</span>
                      <span className="text-white">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {language === 'html' || output.includes('React App Rendered.') ? (
              <iframe 
                id="output-frame"
                className="w-full h-full bg-white"
                title="Output"
                srcDoc={getIframeSrcDoc()}
                sandbox="allow-scripts"
              />
            ) : (
              <pre className="p-4 text-[11px] font-mono text-emerald-400 whitespace-pre-wrap overflow-y-auto max-h-full custom-scrollbar">
                {output}
              </pre>
            )}
          </div>
          
          <div className="p-6 border-t border-[#27272A] bg-[#18181B]">
             <button 
                onClick={onComplete}
                className={`w-full py-4 rounded-xl font-black uppercase text-[10px] tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${
                  isCompleted 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-blue-600 text-white hover:bg-blue-500 animate-pulse'
                }`}
             >
               <CheckCircle className="w-4 h-4" /> {t.complete}
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};
