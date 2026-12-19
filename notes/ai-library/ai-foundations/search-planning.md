# Search and planning

> Explore how an agent selects actions in a state space.

## In one line

Explore how an agent selects actions in a state space.

## How it works

### 1. State

Represent the starting location and goal as states.

### 2. Expand

Generate valid next actions from the current state.

### 3. Compare

Use a cost or heuristic to prioritize candidates.

### 4. Finish

Return a path when a goal state is reached.

## Worked scenario

A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.

For this lesson, trace the scenario through State → Expand → Compare → Finish. Identify the input and output of each stage.

## Watch out

A heuristic can mislead search if it poorly estimates remaining cost.

## Try it

Use the Search and planning workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A heuristic can mislead search if it poorly estimates remaining cost.

## Quick revision

- **State:** Represent the starting location and goal as states.
- **Expand:** Generate valid next actions from the current state.
- **Compare:** Use a cost or heuristic to prioritize candidates.
- **Finish:** Return a path when a goal state is reached.
- **Pitfall:** A heuristic can mislead search if it poorly estimates remaining cost.

## Interview questions

<details><summary>What happens at the Expand stage in Search and planning?</summary>

Generate valid next actions from the current state.

</details>

<details><summary>What happens at the Compare stage in Search and planning?</summary>

Use a cost or heuristic to prioritize candidates.

</details>

<details><summary>What happens at the Finish stage in Search and planning?</summary>

Return a path when a goal state is reached.

</details>
