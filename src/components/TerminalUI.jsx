import React, { useState, useRef, useEffect } from 'react';

const TerminalUI = ({ data, onClose }) => {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState(['admin@andres-os:~$ Type "ls" to list files, or "./run.sh" to execute']);
    
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    
    const inputRef = useRef(null);

    const autocompleteList = ['ls', 'clear', './run.sh', 'cat skills.txt', 'cat experience.log'];

    useEffect(() => {
        if (inputRef.current) inputRef.current.focus();
    }, []);

    const handleKeyDown = (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            
            const match = autocompleteList.find(cmd => cmd.startsWith(input));
            if (match) setInput(match);
            return;
        }

        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < history.length - 1) {
                const nextIndex = historyIndex + 1;
                setHistoryIndex(nextIndex);
                setInput(history[nextIndex]);
            }
            return;
        }

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                const prevIndex = historyIndex - 1;
                setHistoryIndex(prevIndex);
                setInput(history[prevIndex]);
            } else if (historyIndex === 0) {
                setHistoryIndex(-1);
                setInput('');
            }
            return;
        }

        if (e.key === 'Enter') {
            const rawCmd = input.trim();
            const cmd = rawCmd.toLowerCase();
            let response = '';

            if (rawCmd) {
                setHistory((prev) => [rawCmd, ...prev]);
            }
            setHistoryIndex(-1);

            if (cmd === 'ls') {
                response = 'skills.txt   experience.log   ./run.sh';
            } 
            else if (cmd === './run.sh') {
                let scriptOutput = `\n[EXECUTING SCRIPT...]\n\nOVERVIEW:\n${data.overview}\n`;
                
                if (data.projects && data.projects.length > 0) {
                    scriptOutput += `\n[PROJECT EXECUTION LOGS]\n`;
                    data.projects.forEach(p => {
                        scriptOutput += `> ${p.name}\n  ${p.role}\n\n`;
                    });
                }
                
                if (data.education) {
                    scriptOutput += `\n[EDUCATION & BADGES]\n${data.education.join('\n')}\n`;
                }
                if (data.languages) {
                    scriptOutput += `\n[LANGUAGES]\n${data.languages.join('\n')}\n`;
                }

                scriptOutput += `\nSTACK: [${data.stack.join(', ')}]\n`;
                response = scriptOutput;
            }
            else if (cmd === 'clear') {
                setOutput([]);
                setInput('');
                return;
            } 
            else if (cmd.startsWith('cat ')) {
                const file = cmd.split(' ')[1]; 
                
                if (file === 'skills.txt') {
                    response = `\n[SKILLS DATA]\n- AWS & Cloud Infrastructure\n- Docker & Containerization\n- Nginx Web Server\n- Grafana Observability\n- Hardware API Integration\n`;
                } else if (file === 'experience.log') {
                    response = `\n[LOG ENTRY: MARCH 2026]\nSUCCESS: Configured public IP routing for AWS communication.\nSUCCESS: Set up Microsoft Teams alerts via Grafana.\nSUCCESS: Optimized backend architecture for real-time monitoring.\n`;
                } else {
                    response = `cat: ${file}: No such file or directory`;
                }
            } 
            else if (cmd !== '') {
                response = `bash: ${cmd}: command not found`;
            }

            setOutput((prev) => [...prev, `admin@andres-os:~$ ${rawCmd}`, response].filter(Boolean));
            setInput('');

            setTimeout(() => {
                if (inputRef.current) inputRef.current.focus();
            }, 0);
        }
    };

    return (
        <div 
            onPointerDown={(e) => e.stopPropagation()} 
            style={{
                position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
                backgroundColor: 'rgba(0, 0, 0, 0.9)', zIndex: 100, display: 'flex', 
                justifyContent: 'center', alignItems: 'center', pointerEvents: 'auto'
            }}
        >
            <div style={{
                width: '80%', maxWidth: '800px', height: '500px', backgroundColor: '#111',
                border: '1px solid #333', borderRadius: '8px',
                color: '#0f0', fontFamily: 'monospace', fontSize: '1.2rem',
                boxShadow: '0 0 30px rgba(0, 255, 0, 0.1)',
                display: 'flex', flexDirection: 'column', overflow: 'hidden' 
            }}>
                <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                    padding: '10px 20px', backgroundColor: '#1a1a1a', borderBottom: '1px solid #333'
                }}>
                    <span style={{ color: '#666', fontSize: '0.9rem' }}>bash - admin@andres-os</span>
                    <button onClick={onClose} style={{
                        background: 'transparent', color: '#0f0', border: 'none', 
                        fontSize: '1.5rem', cursor: 'pointer', lineHeight: '1'
                    }}>✕</button>
                </div>
                <div 
                    onClick={() => inputRef.current && inputRef.current.focus()}
                    style={{ flex: 1, overflowY: 'auto', padding: '20px' }}
                >
                    {output.map((line, i) => (
                        <div key={i} style={{ whiteSpace: 'pre-wrap', marginBottom: '8px' }}>{line}</div>
                    ))}

                    <div style={{ display: 'flex', marginTop: '10px' }}>
                        <span>admin@andres-os:~$ </span>
                        <input 
                            ref={inputRef}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown} 
                            spellCheck="false" 
                            autoComplete="off"
                            style={{
                                background: 'transparent', border: 'none', color: '#0f0',
                                fontFamily: 'monospace', fontSize: '1.2rem', outline: 'none',
                                marginLeft: '8px', flex: 1
                            }}
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TerminalUI;