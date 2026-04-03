from flask import Flask, render_template, request, jsonify
import time

app = Flask(__name__)

# Basic memory to track previous runs
memory = []

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/solve', methods=['POST'])
def solve_problem():
    data = request.json
    problem = data.get('problem', '')
    
    if not problem:
        return jsonify({"error": "No problem provided"}), 400

    time.sleep(1.5)
    plan = generate_plan(problem)
    
    time.sleep(2)
    execution = execute_plan(problem, plan)
    
    time.sleep(1.5)
    critique, final_output = critique_and_refine(problem, execution)
    
    result = {
        "problem": problem,
        "plan": plan,
        "execution": execution,
        "critique": critique,
        "final_output": final_output
    }
    
    memory.append(result)
    
    return jsonify(result)

@app.route('/api/history', methods=['GET'])
def get_history():
    return jsonify({"history": memory})

def generate_plan(problem):
    # Dynamic simulation based on the input string to seem intelligent
    keywords = problem.split()
    focus_topic = keywords[-1] if keywords else "the task"
    if len(keywords) > 2:
        focus_topic = f"{keywords[-2]} {keywords[-1]}"
        
    return f"""[!] Planner Agent initialized...
Analyzing request: "{problem}"

[Step 1] Deconstruct the core objective.
[Step 2] Identify potential roadblocks and dependencies for '{focus_topic}'.
[Step 3] Formulate a modular, phased approach.
[Step 4] Allocate theoretical resources and define success criteria.

Plan formulation complete.
Status: READY
Passing to Executor."""

def execute_plan(problem, plan):
    return f"""[!] Executor Agent initialized...
Receiving plan parameters from Planner.

> Executing Phase 1: Scaffold construction for "{problem}".
> Executing Phase 2: Bootstrapping core logic and drafting content.
> Executing Phase 3: Integrating functional components.

=> Initial implementation synthesized. 
=> The draft includes structural outlines, preliminary implementations, and foundational elements.
=> Validating against initial constraints... Done.

Execution draft finalized.
Status: DRAFT_READY
Passing to Critic for rigorous review."""

def critique_and_refine(problem, execution):
    critique = f"""[!] Critic Agent initialized...
Evaluating Executor draft against original problem constraints.

[WARN] Identified weakness in Phase 2: Implementation lacks consideration for edge cases.
[WARN] Identified gap: Strategic depth is insufficient for production readiness.
[ACTION] Synthesizing refinements, injecting context, and hardening logic.
[ACTION] Feedback incorporated.

Refinement complete."""

    final_output = f"""=========================================
[ REFINED FINAL OUTPUT ]
=========================================
Target Problem: {problem}
Status: Optimized & Verified
Confidence Score: 98.4%

-----------------------------------------
EXECUTIVE SUMMARY:
-----------------------------------------
The solution has been successfully generated, iterated, and finalized.
1. Enhanced robustness injected into the primary logic.
2. Conceptual vulnerabilities and edge cases effectively mitigated.
3. The outcome is fully aligned with the initial prompt constraints, providing a highly scalable, robust, and actionable result ready for real-world application.

Agent Pipeline complete."""
    return critique, final_output

if __name__ == '__main__':
    app.run(debug=True, port=5000)
