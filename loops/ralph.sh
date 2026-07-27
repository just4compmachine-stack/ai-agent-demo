#!/bin/bash

MAX_ITERATIONS=10
ITERATION=1

echo "Starting Ralph Loop..."

while [ $ITERATION -le $MAX_ITERATIONS ]; do
    echo "=========================================="
    echo "Iteration $ITERATION of $MAX_ITERATIONS"
    echo "=========================================="

    # Run your AI coding assistant, feeding it the prompt file
    # Replace 'claude' with whatever headless CLI tool you use
    claude -p "$(cat ./loops/PROMPT.md)" --permission-mode bypassPermissions
    # codex exec --dangerously-bypass-approvals-and-sandbox "$(cat ./loops/PROMPT.md)"
    # opencode run --auto "$(cat ./loops/PROMPT.md)"

    # Check if all tasks are complete by inspecting prd.json (using grep/jq or letting agent signal)
    if grep -q '"passes": false' prd.json; then
        echo "Tasks remaining. Spawning fresh context for next iteration..."
    else
        echo "All tasks complete! Exiting loop."
        break
    fi

    ITERATION=$((ITERATION + 1))
done