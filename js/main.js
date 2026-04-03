document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('task-form');
    const input = document.getElementById('problem-input');
    const btn = document.getElementById('run-btn');
    const btnText = document.querySelector('.btn-text');
    const btnLoader = document.querySelector('.btn-loader');
    
    const pipelineContainer = document.getElementById('pipeline-container');
    const historyList = document.getElementById('history-list');

    const memory = [];

    // Agent Nodes
    const nodes = {
        planner: {
            card: document.getElementById('agent-planner'),
            badge: document.getElementById('badge-planner'),
            term: document.getElementById('term-planner'),
            conn: document.getElementById('conn-1')
        },
        executor: {
            card: document.getElementById('agent-executor'),
            badge: document.getElementById('badge-executor'),
            term: document.getElementById('term-executor'),
            conn: document.getElementById('conn-2')
        },
        critic: {
            card: document.getElementById('agent-critic'),
            badge: document.getElementById('badge-critic'),
            term: document.getElementById('term-critic'),
            conn: document.getElementById('conn-3')
        },
        final: {
            card: document.getElementById('agent-final'),
            term: document.getElementById('term-final')
        }
    };

    let isProcessing = false;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (isProcessing) return;
        
        const problem = input.value.trim();
        if (!problem) return;

        startProcessingUI();

        try {
            // Mock backend processing entirely locally
            const responseData = await mockBackendProcessing(problem);
            await animatePipeline(responseData);
            
            memory.push(problem);
            addHistoryItem(problem);
        } catch (error) {
            console.error(error);
            showError("System Error: Processing failed.");
        } finally {
            endProcessingUI();
        }
    });

    const sleep = ms => new Promise(r => setTimeout(r, ms));

    async function mockBackendProcessing(problem) {
        // Simulated AI response logic
        const keywords = problem.split(' ');
        let focus_topic = keywords.length > 0 ? keywords[keywords.length - 1] : "the task";
        if (keywords.length > 2) {
            focus_topic = `${keywords[keywords.length - 2]} ${keywords[keywords.length - 1]}`;
        }

        const plan = `[!] Planner Agent initialized...
Analyzing request: "${problem}"

[Step 1] Deconstruct the core objective.
[Step 2] Identify potential roadblocks and dependencies for '${focus_topic}'.
[Step 3] Formulate a modular, phased approach.
[Step 4] Allocate theoretical resources and define success criteria.

Plan formulation complete.
Status: READY
Passing to Executor.`;

        const execution = `[!] Executor Agent initialized...
Receiving plan parameters from Planner.

> Executing Phase 1: Scaffold construction for "${problem}".
> Executing Phase 2: Bootstrapping core logic and drafting content.
> Executing Phase 3: Integrating functional components.

=> Initial implementation synthesized. 
=> The draft includes structural outlines, preliminary implementations, and foundational elements.
=> Validating against initial constraints... Done.

Execution draft finalized.
Status: DRAFT_READY
Passing to Critic for rigorous review.`;

        const critique = `[!] Critic Agent initialized...
Evaluating Executor draft against original problem constraints.

[WARN] Identified weakness in Phase 2: Implementation lacks consideration for edge cases.
[WARN] Identified gap: Strategic depth is insufficient for production readiness.
[ACTION] Synthesizing refinements, injecting context, and hardening logic.
[ACTION] Feedback incorporated.

Refinement complete.`;

        const final_output = `=========================================
[ REFINED FINAL OUTPUT ]
=========================================
Target Problem: ${problem}
Status: Optimized & Verified
Confidence Score: ${(Math.random() * (99.8 - 95.0) + 95.0).toFixed(1)}%

-----------------------------------------
EXECUTIVE SUMMARY:
-----------------------------------------
The solution has been successfully generated, iterated, and finalized.
1. Enhanced robustness injected into the primary logic.
2. Conceptual vulnerabilities and edge cases effectively mitigated.
3. The outcome is fully aligned with the initial prompt constraints, providing a highly scalable, robust, and actionable result ready for real-world application.

Agent Pipeline complete.`;

        // Mock tabular data based on input
        const tableData = [
            { phase: "Phase 1: Foundation", item: `Analyze core requirements for ${focus_topic}`, outcome: "Clear problem definition" },
            { phase: "Phase 2: Strategy", item: "Develop algorithmic structure", outcome: "Actionable roadmap created" },
            { phase: "Phase 3: Execution", item: "Implement robust logic modules", outcome: "Initial draft generated" },
            { phase: "Phase 4: Refinement", item: "Address Critic constraints & edge cases", outcome: "Final optimized solution" },
            { phase: "Phase 5: Deployment", item: "Package output for end-user", outcome: "Ready for application" }
        ];

        // Simulate initial API delay
        await sleep(1500);
        
        return {
            problem,
            plan,
            execution,
            critique,
            final_output,
            tableData
        };
    }

    function startProcessingUI() {
        isProcessing = true;
        btn.disabled = true;
        btnText.classList.add('hidden');
        btnLoader.classList.remove('hidden');
        pipelineContainer.classList.remove('hidden');
        
        Object.values(nodes).forEach(node => {
            if (node.card) node.card.classList.remove('active');
            if (node.badge) {
                node.badge.textContent = 'Waiting';
                node.badge.style.background = '';
            }
            if (node.conn) node.conn.classList.remove('active');
            if (node.card.id === 'agent-final') {
                node.card.classList.add('hidden');
            }
        });
        
        document.getElementById('plan-table-container').classList.add('hidden');
        document.getElementById('plan-table-body').innerHTML = '';

        nodes.planner.term.innerHTML = '<span class="dim">Initializing neuro-link...</span>';
        nodes.executor.term.innerHTML = '<span class="dim">Awaiting plan...</span>';
        nodes.critic.term.innerHTML = '<span class="dim">Awaiting draft...</span>';
        nodes.planner.card.classList.add('active');
        nodes.planner.badge.textContent = 'Allocating';
        nodes.planner.conn.classList.add('active');
    }

    function endProcessingUI() {
        isProcessing = false;
        btn.disabled = false;
        btnText.classList.remove('hidden');
        btnLoader.classList.add('hidden');
    }

    const typeWriter = (element, text, speed = 15) => {
        return new Promise(resolve => {
            element.innerHTML = '';
            let i = 0;
            const timer = setInterval(() => {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i) === '\\n' ? '<br>' : text.charAt(i);
                    i++;
                    element.parentElement.scrollTop = element.parentElement.scrollHeight;
                } else {
                    clearInterval(timer);
                    resolve();
                }
            }, speed);
        });
    };

    async function animatePipeline(data) {
        nodes.planner.badge.textContent = 'Active';
        await typeWriter(nodes.planner.term, data.plan, 10);
        nodes.planner.badge.textContent = 'Completed';
        nodes.planner.conn.classList.remove('active');
        
        nodes.executor.card.classList.add('active');
        nodes.executor.badge.textContent = 'Active';
        nodes.executor.conn.classList.add('active');
        await sleep(1000); 
        await typeWriter(nodes.executor.term, data.execution, 15);
        nodes.executor.badge.textContent = 'Completed';
        nodes.executor.conn.classList.remove('active');

        nodes.critic.card.classList.add('active');
        nodes.critic.badge.textContent = 'Active';
        nodes.critic.conn.classList.add('active');
        await sleep(800);
        await typeWriter(nodes.critic.term, data.critique, 15);
        nodes.critic.badge.textContent = 'Completed';
        nodes.critic.conn.classList.remove('active');

        nodes.final.card.classList.remove('hidden');
        await sleep(500);
        await typeWriter(nodes.final.term, data.final_output, 5);
        
        // Populate table
        const tbody = document.getElementById('plan-table-body');
        tbody.innerHTML = '';
        data.tableData.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${row.phase}</td><td>${row.item}</td><td>${row.outcome}</td>`;
            tbody.appendChild(tr);
        });
        
        document.getElementById('plan-table-container').classList.remove('hidden');
        
        // Setup download button
        const btn = document.getElementById('download-csv-btn');
        btn.onclick = () => downloadCSV(data.tableData, data.problem);
        
        pipelineContainer.scrollTo({
            top: pipelineContainer.scrollHeight,
            behavior: 'smooth'
        });
    }
    
    function downloadCSV(tableData, problemTitle) {
        let csvContent = "Phase,Action Item,Expected Outcome\n";
        tableData.forEach(row => {
            csvContent += `"${row.phase}","${row.item}","${row.outcome}"\n`;
        });
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `NeuroSync_Plan_${problemTitle.replace(/\\s+/g, '_').substring(0,20)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function showError(msg) {
        nodes.planner.term.innerHTML = `<span style="color: #ef4444">${msg}</span>`;
    }

    function addHistoryItem(problem, prepend = true) {
        const emptyMsg = document.querySelector('.empty-history');
        if (emptyMsg) emptyMsg.remove();
        
        const li = document.createElement('li');
        li.className = 'history-item';
        const truncated = problem.length > 25 ? problem.substring(0, 25) + '...' : problem;
        li.textContent = '> ' + truncated;
        
        if (prepend) {
            historyList.prepend(li);
        } else {
            historyList.appendChild(li);
        }
    }
});
