document.addEventListener('DOMContentLoaded', () => {
    // Typing effect for the Hero terminal window
    const heroTerminalOutput = document.getElementById('hero-terminal-output');
    const introCommands = [
        { cmd: 'ls', output: 'features.txt  README.md  bin/  src/  lib/' },
        { cmd: 'cd src/', output: '' },
        { cmd: 'pwd', output: '/home/user/mini-shell/src' }
    ];

    let cmdIndex = 0;
    
    const typeCommand = async (commandObj) => {
        const currentTypingText = document.getElementById('typing-text');
        if (!currentTypingText) return;
        
        currentTypingText.textContent = '';
        currentTypingText.classList.add('typing');
        
        for (let i = 0; i < commandObj.cmd.length; i++) {
            currentTypingText.textContent += commandObj.cmd[i];
            await new Promise(r => setTimeout(r, 150));
        }

        await new Promise(r => setTimeout(r, 1000));
        
        if (commandObj.output) {
            const outputLine = document.createElement('div');
            outputLine.style.color = '#008f11';
            outputLine.style.marginTop = '5px';
            outputLine.style.marginBottom = '15px';
            outputLine.textContent = commandObj.output;
            heroTerminalOutput.appendChild(outputLine);
        }

        // Prepare for next command or end
        cmdIndex++;
        if (cmdIndex < introCommands.length) {
            currentTypingText.id = '';
            currentTypingText.classList.remove('typing');
            
            const newPromptLine = document.createElement('div');
            newPromptLine.innerHTML = `<span class="prompt">user@antigravity:~$</span> <span id="typing-text"></span>`;
            heroTerminalOutput.appendChild(newPromptLine);
            
            setTimeout(() => typeCommand(introCommands[cmdIndex]), 1000);
        }
    };

    if (heroTerminalOutput) {
        setTimeout(() => typeCommand(introCommands[0]), 1500);
    }

    // Code Copy Functionality
    const copyBtn = document.getElementById('copy-code');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const codeElement = document.getElementById('c-code');
            if (codeElement) {
                const code = codeElement.innerText;
                navigator.clipboard.writeText(code).then(() => {
                    const btnText = copyBtn.querySelector('span');
                    const originalText = btnText.textContent;
                    btnText.textContent = 'Copied!';
                    copyBtn.style.background = 'rgba(0, 255, 65, 0.1)';
                    
                    setTimeout(() => {
                        btnText.textContent = originalText;
                        copyBtn.style.background = 'rgba(255, 255, 255, 0.05)';
                    }, 2000);
                });
            }
        });
    }

    // Interactive Terminal Simulation (Elite Version)
    const terminalInput = document.getElementById('terminal-input');
    const history = document.getElementById('history');
    const currentInputText = document.getElementById('current-input-text');
    const demoTerminal = document.getElementById('interactive-terminal');

    let commandHistory = [];
    let historyIndex = -1;

    const commands = {
        'help': () => 'Available commands: ls, cat, clear, whoami, help, date, version, pwd',
        'ls': () => `<span class="t-file">features.txt</span>  <span class="t-file">README.md</span>  <span class="t-dir">bin/</span>  <span class="t-dir">src/</span>  <span class="t-dir">lib/</span>`,
        'pwd': () => '/home/guest/mini-shell',
        'cat features.txt': () => '1. Optimized C Core\n2. Secure Process Isolation\n3. Plugin Support\n4. Low Memory Footprint',
        'whoami': () => 'guest-user-session',
        'version': () => 'Mini Linux Shell v1.0.1 (Stable Build)',
        'date': () => new Date().toLocaleString(),
    };

    const handleCommand = (cmd) => {
        if (cmd === 'clear') {
            history.innerHTML = '';
            return null;
        }
        if (commands[cmd]) {
            return commands[cmd]();
        } else if (cmd === '') {
            return null;
        } else {
            return `<span style="color: var(--error)">Command not found: ${cmd}</span>. Type 'help' for available commands.`;
        }
    };

    if (terminalInput) {
        terminalInput.addEventListener('input', () => {
            currentInputText.textContent = terminalInput.value;
        });

        demoTerminal.addEventListener('click', () => {
            terminalInput.focus();
        });

        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const input = terminalInput.value.trim().toLowerCase();
                if (input) {
                    commandHistory.push(terminalInput.value);
                    historyIndex = commandHistory.length;
                }

                const response = handleCommand(input);
                
                const userLine = document.createElement('div');
                userLine.classList.add('input-line');
                userLine.innerHTML = `<span class="t-prompt">guest@mls:~$</span> <span class="t-cmd">${terminalInput.value}</span>`;
                history.appendChild(userLine);

                if (response) {
                    const responseLine = document.createElement('div');
                    responseLine.style.marginBottom = '15px';
                    responseLine.style.color = '#e0e0e0';
                    responseLine.style.whiteSpace = 'pre-line';
                    responseLine.innerHTML = response;
                    history.appendChild(responseLine);
                }

                terminalInput.value = '';
                currentInputText.textContent = '';
                demoTerminal.scrollTop = demoTerminal.scrollHeight;
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (historyIndex > 0) {
                    historyIndex--;
                    terminalInput.value = commandHistory[historyIndex];
                    currentInputText.textContent = terminalInput.value;
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (historyIndex < commandHistory.length - 1) {
                    historyIndex++;
                    terminalInput.value = commandHistory[historyIndex];
                    currentInputText.textContent = terminalInput.value;
                } else {
                    historyIndex = commandHistory.length;
                    terminalInput.value = '';
                    currentInputText.textContent = '';
                }
            }
        });
    }

    // Interactive Terminal Boot Sequence
    const demoSection = document.querySelector('.demo');
    let bootTriggered = false;

    const bootLines = [
        "Initializing Mini Linux Shell v1.0.1...",
        "Checking system integrity... [OK]",
        "Loading kernel modules... [OK]",
        "Mounting file systems... [OK]",
        "Network interface eth0 up. [OK]",
        "System ready for guest access.",
        "",
        "Type 'help' to begin."
    ];

    const runBootSequence = async () => {
        if (bootTriggered) return;
        bootTriggered = true;

        for (const line of bootLines) {
            const lineEl = document.createElement('div');
            lineEl.style.color = line.includes('[OK]') ? 'var(--terminal-green)' : '#e0e0e0';
            lineEl.style.marginBottom = '2px';
            lineEl.textContent = line;
            history.appendChild(lineEl);
            demoTerminal.scrollTop = demoTerminal.scrollHeight;
            await new Promise(r => setTimeout(r, Math.random() * 150 + 50));
        }

        const inputArea = document.querySelector('.demo .input-line');
        if (inputArea) inputArea.style.opacity = '1';
        terminalInput.focus();
    };

    const bootObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            runBootSequence();
        }
    }, { threshold: 0.2 });

    if (demoSection) {
        bootObserver.observe(demoSection);
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for Timeline Animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-step').forEach(step => {
        animateObserver.observe(step);
    });
});
